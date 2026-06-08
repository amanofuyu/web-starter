import { describe, expect, it, vi } from 'vitest'

const parseRecommendationsResponse = vi.hoisted(() => vi.fn((payload: unknown) => payload))

vi.mock('@/lib/api/schemas', () => ({
  recommendationsResponseSchema: {
    parse: parseRecommendationsResponse,
  },
}))

async function importRecommendationsRoute() {
  vi.resetModules()
  parseRecommendationsResponse.mockClear()
  return import('@/app/api/recommendations/route')
}

describe('recommendations route', () => {
  it('返回前使用响应 schema 校验推荐数据', async () => {
    const { GET } = await importRecommendationsRoute()

    const response = GET()
    const payload = await response.json()

    expect(parseRecommendationsResponse).toHaveBeenCalledTimes(1)
    expect(parseRecommendationsResponse).toHaveBeenCalledWith(payload)
    expect(payload).toEqual({
      items: expect.arrayContaining([
        expect.objectContaining({
          id: expect.any(String),
          reason: expect.any(String),
          title: expect.any(String),
        }),
      ]),
    })
  })
})
