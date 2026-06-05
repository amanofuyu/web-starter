import { execFile } from 'node:child_process'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { promisify } from 'node:util'
import { afterEach, describe, expect, it } from 'vitest'

const repoRoot = path.resolve(fileURLToPath(import.meta.url), '../../..')
const checkerPath = path.join(repoRoot, 'scripts/check-ai-boundaries.mjs')
const execFileAsync = promisify(execFile)

let tempRoot: string | undefined

async function createTempProject() {
  tempRoot = await mkdtemp(path.join(tmpdir(), 'ai-boundaries-'))
  return tempRoot
}

async function writeProjectFile(root: string, filePath: string, content: string) {
  const absolutePath = path.join(root, filePath)
  await mkdir(path.dirname(absolutePath), { recursive: true })
  await writeFile(absolutePath, content, { encoding: 'utf8', flag: 'w' })
}

async function runChecker(root: string) {
  try {
    const result = await execFileAsync('node', [checkerPath, root], { cwd: repoRoot })
    return {
      exitCode: 0,
      stdout: result.stdout,
      stderr: result.stderr,
    }
  }
  catch (error) {
    const execError = error as { code?: number, stdout?: string, stderr?: string }
    return {
      exitCode: execError.code ?? 1,
      stdout: execError.stdout ?? '',
      stderr: execError.stderr ?? '',
    }
  }
}

afterEach(async () => {
  if (tempRoot) {
    await rm(tempRoot, { recursive: true, force: true })
    tempRoot = undefined
  }
})

describe('check-ai-boundaries', () => {
  it('拒绝 AI 开发中容易破坏架构边界的导入', async () => {
    const root = await createTempProject()

    await Promise.all([
      writeProjectFile(root, 'src/features/login/login-form.tsx', `
'use client'

import { getCurrentUser } from '@/server/queries/user'

export function LoginForm() {
  return <form>{getCurrentUser.name}</form>
}
`),
      writeProjectFile(root, 'src/app/page.tsx', `
import { products } from '@/lib/mocks/products'

export default function Page() {
  return products.length
}
`),
      writeProjectFile(root, 'src/components/ui/button.tsx', `
import { LoginForm } from '@/features/login/login-form'

export function Button() {
  return <LoginForm />
}
`),
    ])

    const result = await runChecker(root)

    expect(result.exitCode).toBe(1)
    expect(result.stdout).toContain('Client Component 不得导入服务端模块')
    expect(result.stdout).toContain('页面不得直接导入 mock 数据源')
    expect(result.stdout).toContain('src/components/ui 是 shadcn 源码区')
  })

  it('拒绝 Client Component 通过中间模块间接触达服务端边界', async () => {
    const root = await createTempProject()

    await Promise.all([
      writeProjectFile(root, 'src/features/profile/profile-panel.tsx', `
'use client'

import { ProfileSummary } from '@/components/common/profile-summary'

export function ProfilePanel() {
  return <ProfileSummary />
}
`),
      writeProjectFile(root, 'src/components/common/profile-summary.tsx', `
import { getCurrentUserProfile } from '@/server/queries/user'

export function ProfileSummary() {
  return <div>{getCurrentUserProfile.name}</div>
}
`),
      writeProjectFile(root, 'src/features/login/login-form.tsx', `
'use client'

import { readSecret } from '@/lib/secrets'

export function LoginForm() {
  return <form>{readSecret()}</form>
}
`),
      writeProjectFile(root, 'src/lib/secrets.ts', `
import { env } from '@/lib/env'

export function readSecret() {
  return env.SERVER_ONLY_EXAMPLE_SECRET
}
`),
    ])

    const result = await runChecker(root)

    expect(result.exitCode).toBe(1)
    expect(result.stdout).toContain('Client Component 不得直接或间接导入服务端模块')
    expect(result.stdout).toContain('Client Component 不得直接或间接导入服务端环境变量模块')
  })

  it('允许符合项目分层规则的导入', async () => {
    const root = await createTempProject()

    await Promise.all([
      writeProjectFile(root, 'src/app/page.tsx', `
import { listProducts } from '@/server/queries/products'

export default async function Page() {
  return (await listProducts()).length
}
`),
      writeProjectFile(root, 'src/features/login/login-form.tsx', `
'use client'

import { Button } from '@/components/ui/button'

export function LoginForm() {
  return <Button type="submit">登录</Button>
}
`),
      writeProjectFile(root, 'src/components/ui/button.tsx', `
export function Button(props: React.ComponentProps<'button'>) {
  return <button {...props} />
}
`),
    ])

    const result = await runChecker(root)

    expect(result.exitCode).toBe(0)
    expect(result.stdout).toContain('AI 边界检查通过')
  })
})
