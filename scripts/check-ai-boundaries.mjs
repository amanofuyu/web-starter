#!/usr/bin/env node

import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'

const defaultRoot = path.resolve(fileURLToPath(import.meta.url), '../..')
const root = path.resolve(process.argv[2] ?? defaultRoot)
const sourceRoot = path.join(root, 'src')

const ignoredDirectories = new Set([
  '.git',
  '.next',
  'coverage',
  'dist',
  'node_modules',
  'out',
  'playwright-report',
  'test-results',
])

const importPatterns = [
  /\bfrom\s+['"]([^'"]+)['"]/g,
  /import\s*['"]([^'"]+)['"]/g,
  /import\s*\(\s*['"]([^'"]+)['"]\s*\)/g,
]

const violations = []

function toPosix(filePath) {
  return filePath.split(path.sep).join('/')
}

function relativeToRoot(filePath) {
  return toPosix(path.relative(root, filePath))
}

async function collectSourceFiles(directory) {
  const files = []

  async function visit(currentDirectory) {
    let entries = []

    try {
      entries = await readdir(currentDirectory, { withFileTypes: true })
    }
    catch {
      return
    }

    for (const entry of entries) {
      if (entry.isDirectory()) {
        if (!ignoredDirectories.has(entry.name)) {
          await visit(path.join(currentDirectory, entry.name))
        }
        continue
      }

      if (entry.isFile() && /\.(?:ts|tsx)$/.test(entry.name)) {
        files.push(path.join(currentDirectory, entry.name))
      }
    }
  }

  await visit(directory)
  return files
}

function hasUseClientDirective(content) {
  const statements = content
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .map(line => line.trim())
    .filter(line => line.length > 0 && !line.startsWith('//'))
    .slice(0, 5)

  return statements.some(line => line === '\'use client\'' || line === '\'use client\';' || line === '"use client"' || line === '"use client";')
}

function getImportSpecifiers(content) {
  const specifiers = []

  for (const line of content.split(/\r?\n/)) {
    for (const pattern of importPatterns) {
      pattern.lastIndex = 0
      let match = pattern.exec(line)
      while (match) {
        specifiers.push(match[1])
        match = pattern.exec(line)
      }
    }
  }

  return specifiers
}

function resolveImport(filePath, specifier) {
  if (specifier.startsWith('@/')) {
    return path.join(sourceRoot, specifier.slice(2))
  }

  if (specifier.startsWith('src/')) {
    return path.join(root, specifier)
  }

  if (specifier.startsWith('.')) {
    return path.resolve(path.dirname(filePath), specifier)
  }

  return undefined
}

async function pointsAtFile(importedPath, targetFile) {
  if (!importedPath) {
    return false
  }

  const normalizedTarget = path.resolve(targetFile)
  const candidates = [
    importedPath,
    `${importedPath}.ts`,
    `${importedPath}.tsx`,
    path.join(importedPath, 'index.ts'),
    path.join(importedPath, 'index.tsx'),
  ]

  for (const candidate of candidates) {
    const normalizedCandidate = path.resolve(candidate)
    if (normalizedCandidate === normalizedTarget) {
      return true
    }

    try {
      const candidateStat = await stat(normalizedCandidate)
      if (candidateStat.isFile() && normalizedCandidate === normalizedTarget) {
        return true
      }
    }
    catch {
      // 路径可能没有扩展名或是包导入，继续用静态路径判断即可。
    }
  }

  return false
}

async function pointsInto(importedPath, targetDirectory) {
  if (!importedPath) {
    return false
  }

  const normalizedTarget = path.resolve(targetDirectory)
  const candidates = [
    importedPath,
    `${importedPath}.ts`,
    `${importedPath}.tsx`,
    path.join(importedPath, 'index.ts'),
    path.join(importedPath, 'index.tsx'),
  ]

  for (const candidate of candidates) {
    const normalizedCandidate = path.resolve(candidate)
    if (normalizedCandidate === normalizedTarget || normalizedCandidate.startsWith(`${normalizedTarget}${path.sep}`)) {
      return true
    }

    try {
      const candidateStat = await stat(normalizedCandidate)
      const realCandidate = candidateStat.isDirectory()
        ? normalizedCandidate
        : path.dirname(normalizedCandidate)
      if (realCandidate === normalizedTarget || realCandidate.startsWith(`${normalizedTarget}${path.sep}`)) {
        return true
      }
    }
    catch {
      // 路径可能没有扩展名或是包导入，继续用静态路径前缀判断即可。
    }
  }

  return false
}

async function resolveImportFile(importedPath) {
  if (!importedPath) {
    return undefined
  }

  const candidates = [
    importedPath,
    `${importedPath}.ts`,
    `${importedPath}.tsx`,
    path.join(importedPath, 'index.ts'),
    path.join(importedPath, 'index.tsx'),
  ]

  for (const candidate of candidates) {
    try {
      const candidateStat = await stat(candidate)
      if (candidateStat.isFile()) {
        return path.resolve(candidate)
      }
    }
    catch {
      // 只追踪仓库内存在的 TypeScript 模块。
    }
  }

  return undefined
}

function addViolation(filePath, specifier, reason) {
  violations.push({
    file: relativeToRoot(filePath),
    reason,
    specifier,
  })
}

async function checkFile(filePath) {
  const content = await readFile(filePath, 'utf8')
  const relativePath = relativeToRoot(filePath)
  const imports = getImportSpecifiers(content)
  const isClientComponent = hasUseClientDirective(content)
  const isPage = /^src\/app\/.*\/page\.tsx$/.test(relativePath) || relativePath === 'src/app/page.tsx'
  const isUiComponent = relativePath.startsWith('src/components/ui/')

  for (const specifier of imports) {
    const importedPath = resolveImport(filePath, specifier)
    const importsServer = await pointsInto(importedPath, path.join(sourceRoot, 'server'))
    const importsMocks = await pointsInto(importedPath, path.join(sourceRoot, 'lib/mocks'))
    const importsFeatures = await pointsInto(importedPath, path.join(sourceRoot, 'features'))

    if (isClientComponent && importsServer) {
      addViolation(filePath, specifier, 'Client Component 不得导入服务端模块')
    }

    if (isPage && importsMocks) {
      addViolation(filePath, specifier, '页面不得直接导入 mock 数据源')
    }

    if (isUiComponent && (importsFeatures || importsServer || importsMocks)) {
      addViolation(filePath, specifier, 'src/components/ui 是 shadcn 源码区，不得导入业务模块、服务端模块或 mock 数据')
    }
  }
}

const files = await collectSourceFiles(sourceRoot)
const fileImports = new Map()

for (const file of files) {
  const content = await readFile(file, 'utf8')
  const imports = getImportSpecifiers(content)
  fileImports.set(path.resolve(file), imports)
}

async function findForbiddenDependency(startFile, isForbiddenImport) {
  const visited = new Set()
  const queue = [{
    chain: [],
    file: path.resolve(startFile),
  }]

  while (queue.length > 0) {
    const current = queue.shift()

    if (!current || visited.has(current.file)) {
      continue
    }

    visited.add(current.file)

    const imports = fileImports.get(current.file) ?? []
    for (const specifier of imports) {
      const importedPath = resolveImport(current.file, specifier)
      const nextChain = [...current.chain, `${relativeToRoot(current.file)} -> ${specifier}`]

      if (await isForbiddenImport(importedPath)) {
        return nextChain
      }

      const nextFile = await resolveImportFile(importedPath)
      if (nextFile && nextFile.startsWith(sourceRoot) && !visited.has(nextFile)) {
        queue.push({
          chain: nextChain,
          file: nextFile,
        })
      }
    }
  }

  return undefined
}

await Promise.all(files.map(checkFile))

for (const file of files) {
  const content = await readFile(file, 'utf8')
  if (!hasUseClientDirective(content)) {
    continue
  }

  const serverChain = await findForbiddenDependency(file, importedPath => pointsInto(importedPath, path.join(sourceRoot, 'server')))
  if (serverChain && serverChain.length > 1) {
    addViolation(file, serverChain.join(' => '), 'Client Component 不得直接或间接导入服务端模块')
  }

  const envChain = await findForbiddenDependency(file, importedPath => pointsAtFile(importedPath, path.join(sourceRoot, 'lib/env.ts')))
  if (envChain) {
    addViolation(file, envChain.join(' => '), 'Client Component 不得直接或间接导入服务端环境变量模块')
  }
}

if (violations.length > 0) {
  console.log('AI 边界检查失败：')
  for (const violation of violations) {
    console.log(`- ${violation.reason}: ${violation.file} -> ${violation.specifier}`)
  }
  process.exit(1)
}

console.log('AI 边界检查通过')
