/*
 * @Author: HuangAn anzai0304@163.com
 * @Date: 2026-12-03 14:34:47
 * @LastEditors: HuangAn anzai0304@163.com
 * @LastEditTime: 2026-12-03 17:29:59
 * @FilePath: \myreactreview\src\pages\UserDetail.jsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { useEffect, useState } from "react"
import { useParams } from "react-router"
import { getUser } from "@/api/user"

const UserDetail = () => {
  const userId = useParams().uid
  const [loading, setLoading] = useState(false)
  const [userData, setUserData] = useState({})

  async function load() {
    setLoading(true)
    try {
      const data = await getUser(userId)
      setUserData(data)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- 进页后再拉用户
    void load()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- 只随 userId 变化重新请求
  }, [userId])

  return (
    <div className="p-8 bg-amber-50 border rounded-2xl m-2">
      用户详情
      {loading ? (
        <p>加载中...</p>
      ) : userData.name ? (
        <ul>
          <li>姓名：{userData.name}</li>
          <li>用户名：{userData.username}</li>
          <li>邮箱：{userData.email}</li>
        </ul>
      ) : null}
    </div>
  )
}

export default UserDetail
