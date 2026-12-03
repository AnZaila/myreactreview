import { isRouteErrorResponse, Link, useRouteError } from 'react-router'

export default function ErrorPage() {
  const error = useRouteError()
  const message = isRouteErrorResponse(error)
    ? `${error.status} ${error.statusText}`
    : error?.message ?? '出错了'

  return (
    <div className="not-found">
      <h2>页面出错</h2>
      <p>{message}</p>
      <Link to="/">回首页</Link>
    </div>
  )
}
