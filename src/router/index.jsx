import { createBrowserRouter } from 'react-router'
import RootLayout from '@/layouts/RootLayout'
import ErrorPage from '@/pages/ErrorPage'
import NotFound from '@/pages/NotFound'
/* 
先分清ES Module 的两种导出
// 命名导出（named export）：导出名 = 标识符名
export function Component() {}      // 导出名是 "Component"
export function Home() {}           // 导出名是 "Home"
export const foo = 1                // 导出名是 "foo"

// 默认导出（default export）：导出名固定是 "default"
export default function Home() {}   // 导出名是 "default"，函数名叫 Home
export default function () {}       // 导出名是 "default"
export default 123                  // 导出名是 "default"
*/

/* lazy是一个固定属性，对于Component
lazy 要求 Component 命名导出
*/
const lazyPage = (importPage) => async () => {
  const mod = await importPage()
  return { Component: mod.default }
}
/* 
// 不用包装函数的写法
// 每次都要手写 .then
{ path: '/', lazy: () => import('./pages/Home').then(m => ({ Component: m.default })) }
*/
export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: ErrorPage,
    HydrateFallback: () => <p>加载中...</p>,
    children: [
      {
        index: true,
        handle: { title: '首页', loading: '首页加载中...' },
        lazy: lazyPage(() => import('@/pages/Home')),
      },
      {
        path: 'about',
        handle: { title: '关于', loading: '关于页加载中...' },
        lazy: lazyPage(() => import('@/pages/About')),
      },
      {
        path: 'users/:uid',
        handle: { title: '用户' },
        lazy: lazyPage(() => import('@/pages/UserDetail')),
      },
      {
        path: 'post',
        handle: { title: '文章列表' },
        lazy: lazyPage(() => import('@/pages/PostList')),
        children: [
        ]
      },
      {
        path: 'post-tanstack-query',
        handle: { title: '文章列表-TanStack Query' },
        lazy: lazyPage(() => import('@/pages/PostListsWithTanStackQuery')),
      },
      {
        path: 'post/:postId',
        handle: { title: '文章详情' },
        lazy: lazyPage(() => import('@/pages/PostDetail'))
      },
      {
        path: '*',
        handle: { title: '未找到' },
        Component: NotFound,
      },
    ],
  },
])
