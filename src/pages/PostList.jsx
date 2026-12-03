import { useEffect, useState } from "react"
import { getPosts } from "../api/post"
import { Outlet, useNavigate } from "react-router"

const PostList = () => {
  const [loading, setLoading] = useState(false)
  const [postList, setPostList] = useState([])
  const navigate = useNavigate()
  async function load() {
    setLoading(true)
    try {
      const res = await getPosts()
      setPostList(res)
    } finally {
      setLoading(false)
    }
  }

  //
  const loadPostDetail = (id) => {
    navigate(`/post/${id}`)
  }


  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 进页后再拉列表
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 只在挂载时请求一次
  }, [])
  return (
    <div>
      <h2 className="p-2">文章列表</h2>
      {loading ? (
        <p className="p-3">加载中...</p>
      ) : (
        <div className="p-3 flex flex-2">
          <ul className="flex flex-col gap-2">
            {postList.map((post) => (
              <li
                key={post.id}
                className="text-left border rounded-2xl cursor-pointer"
                onClick={() => loadPostDetail(post.id)}
              >
                <h4 className="p-2 font-bold">{post.title}</h4>
                <div>
                  <p className="p-2">{post.body}</p>
                </div>
              </li>
            ))}
            </ul>
            <Outlet/>
        </div>
      )}
    </div>
  )
}

export default PostList
