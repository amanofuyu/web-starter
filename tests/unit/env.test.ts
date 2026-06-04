import { describe, expect, it } from 'vitest'

import { parseEnv } from '@/lib/env'

describe('parseEnv', () => {
  it('校验服务端和客户端环境变量并返回类型化结果', () => {
    const env = parseEnv({
      APP_API_BASE_URL: 'https://example.com',
      SERVER_ONLY_EXAMPLE_SECRET: 'secret',
      NEXT_PUBLIC_APP_NAME: 'Colorway Starter',
    })

    expect(env.APP_API_BASE_URL).toBe('https://example.com')
    expect(env.NEXT_PUBLIC_APP_NAME).toBe('Colorway Starter')
  })

  it('拒绝无效的 base URL', () => {
    expect(() =>
      parseEnv({
        APP_API_BASE_URL: 'not-a-url',
        SERVER_ONLY_EXAMPLE_SECRET: 'secret',
        NEXT_PUBLIC_APP_NAME: 'Colorway Starter',
      }),
    ).toThrow(/环境变量校验失败/)
  })
})
