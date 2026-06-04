import { unstable_noStore as noStore } from 'next/cache'

import { getMockCurrentUser } from '@/lib/mocks/user'

export async function getCurrentUserProfile() {
  // 用户私有数据默认动态隔离，避免未来接入真实登录态时被公共缓存误复用。
  noStore()
  return getMockCurrentUser()
}
