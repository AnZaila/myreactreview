import { useEffect, useState } from 'react'

const UserProfileCard = ({ userId = 1 }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    // ✅ 每次 effect 执行都创建一个全新的 controller
    // AbortController 必须和它要中止的请求“同生命周期”
    // 把 controller 和 load 都移进 useEffect 内部，让“创建 controller → 发请求 → 清理时 abort”形成闭环，才是正确写法。
    const controller = new AbortController()

    const load = async () => {
      setLoading(true)
      setError(null)
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`,
          { signal: controller.signal },
        )
        // console.log('res', await res.json())
        if (!res.ok) throw new Error('加载失败')
        const data = await res.json()
        setUser(data)
      } catch (err) {
        if (err.name === 'AbortError') return
        setError(err.message)
      } finally {
        // 如果已被 abort，finally 仍会执行，但组件可能已卸载，无害
        setLoading(false)
      }
    }

    load()

    // ✅ 清理函数捕获的是本次 effect 的 controller
    return () => controller.abort()
  }, [userId])

  if (loading) return <p>加载中…</p>
  if (error) return <p>{error}</p>
  if (!user) return null

  return (
    <div className="border border-radius">
      <h3>{user.name}</h3>
      <ul>
        <li>姓名：{user.name}</li>
        <li>用户名：{user.username}</li>
        <li>邮箱：{user.email}</li>
        <li>电话：{user.phone}</li>
      </ul>
    </div>
  )
}

export default UserProfileCard