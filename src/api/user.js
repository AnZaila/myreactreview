import { get } from './request'

export function getUser(id) {
  return get(`/users/${id}`)
}
