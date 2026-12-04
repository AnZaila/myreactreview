import { useEffect, useState } from "react"
import { useNavigate, useParams } from "react-router"
import { getPostDetail } from "../api/post"

const PostDetail = () => {
  const { postId } = useParams()
  const [post, setPost] = useState({})
  const navigate = useNavigate()
  //
  useEffect(() => {
    let ignore = false
    if (!ignore) {
      getPostDetail(postId).then(res => {
        setPost(res)
      })
    }
    return () => { ignore = true }
  }, [postId])
  return (
    <div>
      <div className="text-left">
        <button className="border rounded-2xl px-2 py-1 bg-amber-100 cursor-pointer" onClick={() => navigate('/post')}>返回文章详情</button>
      </div>
      <h2>文章详情</h2>
      {JSON.stringify(post)}
    </div>
  )
}

export default PostDetail