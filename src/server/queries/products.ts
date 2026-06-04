import { cache } from 'react'

import { getMockProductById, listMockProducts } from '@/lib/mocks/products'

// 公开商品示例数据允许静态缓存；接入真实接口时可按业务需要改为 revalidate。
export const getProducts = cache(async () => {
  return listMockProducts()
})

// 商品详情是公开数据；此处沿用静态 mock，真实业务中应显式记录缓存策略。
export const getProduct = cache(async (id: string) => {
  return getMockProductById(id)
})
