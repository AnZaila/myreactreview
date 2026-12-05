import { useInfiniteQuery } from "@tanstack/react-query"
import { useNavigate } from "react-router"
import { getPosts } from '@/api/post'
const PostList = () => {
  const navigate = useNavigate()

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isLoading, isError } = useInfiniteQuery({
    queryKey: ['posts'],
    queryFn: ({ pageParam }) => getPosts({ _page: pageParam, _limit: 4 }),
    initialPageParam: 0, // 必需的
    getNextPageParam: (lastPage, allPages) => {
      if (lastPage.length < 4) return undefined
      return allPages.length // 下一页的_page
    },
    gcTime: 0
  })

  const postList = data?.pages.flat() ?? []

  const loadPostDetail = (id) => navigate(`/post/${id}`)

  if (isLoading) return <p className="p-3">加载中...</p>
  if (isError) return <p className="p-3">加载失败，请重试</p>

  return (
    <div>
      <h2 className="p-2">文章列表 · TanStack Query</h2>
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

      {isFetchingNextPage && <p className="p-3">加载更多...</p>}

      <div className="flex justify-center">
        <button
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetchingNextPage}
        >
          {hasNextPage ? "加载更多" : "没有更多了"}
        </button>
      </div>
    </div>
  )
}

export default PostList