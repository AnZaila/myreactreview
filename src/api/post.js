import { get } from "./request";

export function getPosts(params) {
  return get("/posts", { params: params });
}

export function getPostDetail(postId) {
  return get(`/posts/${postId}`);
}
