import antfu from '@antfu/eslint-config'

export default antfu({
  typescript: true,
  react: true,
  nextjs: true,
  jsx: true,
  stylistic: {
    indent: 2,
    semi: false,
    quotes: 'single',
  },
  ignores: [
    '.next',
    'next-env.d.ts',
    'node_modules',
    'playwright-report',
    'test-results',
  ],
}, {
  files: ['src/components/ui/**/*.tsx'],
  rules: {
    'react/no-context-provider': 'off',
    'react/no-use-context': 'off',
    'react-refresh/only-export-components': 'off',
  },
}, {
  files: ['src/providers/theme-provider.tsx'],
  rules: {
    'react/no-context-provider': 'off',
    'react/no-use-context': 'off',
    'react/set-state-in-effect': 'off',
    'react/use-state': 'off',
    'react-refresh/only-export-components': 'off',
  },
})
