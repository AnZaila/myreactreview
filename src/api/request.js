/*
 * @Author: HuangAn anzai0304@163.com
 * @Date: 2026-12-03 15:53:32
 * @LastEditors: HuangAn anzai0304@163.com
 * @LastEditTime: 2026-12-03 15:53:41
 * @FilePath: \myreactreview\src\api\request.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import axios from 'axios'

const http = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 15000,
})

http.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const status = err.response?.status
    return Promise.reject(new Error(status ? `加载失败 (${status})` : err.message))
  },
)

export function get(url, config) {
  return http.get(url, config)
}

export function post(url, data, config) {
  return http.post(url, data, config)
}

export function put(url, data, config) {
  return http.put(url, data, config)
}

export function del(url, config) {
  return http.delete(url, config)
}
