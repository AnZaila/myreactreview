import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { getPostDetail } from "../api/post"
import { useQuery } from "@tanstack/react-query"

const PostDetail = () => {
  const { postId } = useParams()
  // const [post, setPost] = useState({})
  const navigate = useNavigate()
  // 1、
  // useEffect(() => {
  //   let ignore = false
  //   getPostDetail(postId).then(res => {
  //   if (!ignore) setPost(res)
  //   })
  //   return () => { ignore = true }
  // }, [postId])

  // 2、TanStack
  const { data: post, isLoading, isError, error } = useQuery({
    queryKey: ['post', postId],
    queryFn: () => getPostDetail(postId),
    enabled: !!postId // 无postId时不请求
  })
  return (
    <div>
      <div className="text-left">
        <button className="p-2" onClick={() => navigate(-1)}>返回</button>
      </div>
      <h2>文章详情</h2>
      {isLoading && <p>加载中...</p>}
      {isError && <p>加载失败：{error?.message}</p>}
      {post && <pre className="text-left overflow-auto">{JSON.stringify(post, null, 2)}</pre>}
    </div>
  )
}

export default PostDetail