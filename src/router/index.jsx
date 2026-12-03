import { createBrowserRouter } from 'react-router'
import RootLayout from '@/layouts/RootLayout'
import ErrorPage from '@/pages/ErrorPage'
import NotFound from '@/pages/NotFound'

const lazyPage = (loader) => async () => {
  const mod = await loader()
  return { Component: mod.default }
}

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
        path: 'tasks',
        handle: { title: '任务' },
        
      },
      {
        path: '*',
        handle: { title: '未找到' },
        Component: NotFound,
      },
    ],
  },
])
