import { get } from './request'

export function getPosts() {
  return get('/posts', { params: { _limit: 10 } })
}

export function getPostDetail(postId) {
  return get(`/posts/${postId}`);
}
