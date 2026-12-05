import { useEffect } from 'react'
import { NavLink, Outlet, useMatches, useNavigation } from 'react-router'
import '@/assets/styles/App.css'

export default function RootLayout() {
  const navigation = useNavigation()
  const matches = useMatches()
  const handle = [...matches].reverse().find((match) => match.handle)?.handle
  const isLoading = navigation.state === 'loading'
  const loadingText =
    navigation.location?.pathname === '/about'
      ? '关于页加载中...'
      : navigation.location?.pathname === '/'
        ? '首页加载中...'
        : (handle?.loading ?? '加载中...')

  useEffect(() => {
    document.title = handle?.title ? `${handle.title} · myreact` : 'myreact'
  }, [handle])

  return (
    <>
      <nav className="app-nav">
        {/* end end = "精确匹配到 to 才算激活", 如果不写end，访问/about 也会匹配到 /  */}
        <NavLink to="/" end>
          首页
        </NavLink>
        <NavLink to="/about">关于</NavLink>
        <NavLink to="/users/1">用户</NavLink>
        <NavLink to="/post">文章列表</NavLink>
        <NavLink to="/post-tanstack-query">文章列表-TanStack Query</NavLink>
      </nav>
      {isLoading ? <p className="route-loading">{loadingText}</p> : null}
      <Outlet />
    </>
  )
}
