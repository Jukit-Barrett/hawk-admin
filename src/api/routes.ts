import { http } from '@/utils/http'

export type AsyncRouteResult = {
  success: boolean
  data: Array<any>
}

export const getAsyncRoutes = () => {
  return http.request<AsyncRouteResult>('get', '/get-async-routes')
}
