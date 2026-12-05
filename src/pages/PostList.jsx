import { useEffect, useState } from "react"
import { getPosts } from "../api/post"
import { useNavigate } from "react-router"

const PostList = () => {
  const [loading, setLoading] = useState(false)
  const [postList, setPostList] = useState([])
  const [pageParams, setPageParams] = useState({ _page: 0, _limit: 4 })
  const navigate = useNavigate()

  //
  const loadPostDetail = (id) => {
    navigate(`/post/${id}`)
  }
  //
  const loadMore = () => {
    setPageParams((prev) => ({ ...prev, _page: prev._page + 1 }))
  }

  // 1、不使用标志位解决竞争态，在StrictMode下会调用两次
  // useEffect(() => {
  //   async function load() {
  //     setLoading(true)
  //     try {
  //       const res = await getPosts(pageParams)
  //       setPostList((prev) => [...prev, ...res])
  //     } finally {
  //       setLoading(false)
  //     }
  //   }
  //   // eslint-disable-next-line react-hooks/set-state-in-effect -- 进页后再拉列表
  //   load()
  // }, [pageParams])

  // 2、使用标志位
  useEffect(() => {
    let cancelled = false
    async function load() {
      setLoading(true)
      try {
        const res = await getPosts(pageParams)
        if (cancelled) return
        setPostList((prev) => (pageParams._page === 0 ? res : [...prev, ...res]))
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [pageParams])

  // 3、使用 TanStack Query（见另一个页面）
  return (
    <div>
      <h2 className="p-2">文章列表</h2>
      <div className="p-3 flex flex-2">
        <ul className="flex flex-col gap-2">
          {postList.map((post) => (
            <li
              key={post.id}
              className="text-left border rounded-2xl cursor-pointer"
              onClick={() => loadPostDetail(post.id)}
            >
              <h4 className="p-2 font-bold">{post.title}</h4>
              <p className="p-2">{post.body}</p>
            </li>
          ))}
        </ul>
      </div>

      {loading && <p className="p-3">加载中...</p>}

      <div className="flex justify-center">
        {!loading && <button onClick={loadMore} disabled={loading} className="...">
          加载更多
        </button>}
      </div>
    </div>
  )
}

export default PostList
