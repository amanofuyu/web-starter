import process from 'node:process'
import { z } from 'zod'

const envSchema = z.object({
  APP_API_BASE_URL: z.url().default('http://localhost:3000'),
  SERVER_ONLY_EXAMPLE_SECRET: z.string().min(1).default('local-secret'),
  NEXT_PUBLIC_APP_NAME: z.string().min(1).default('Colorway Starter'),
})

export type AppEnv = z.infer<typeof envSchema>

export function parseEnv(source: NodeJS.ProcessEnv | Record<string, string | undefined>): AppEnv {
  const result = envSchema.safeParse(source)

  if (!result.success) {
    throw new Error(`环境变量校验失败：${z.prettifyError(result.error)}`)
  }

  return result.data
}

export const env = parseEnv(process.env)
