/*
 * @Author: Anzai anzai0304@163.com
 * @Date: 2026-11-16 15:08:09
 * @LastEditors: Anzai anzai0304@163.com
 * @LastEditTime: 2026-11-16 15:41:16
 * @FilePath: \MyReact\src\components\Day3\UserInfo.jsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import styles from '@/assets/styles/UserInfoCard.module.css'
const UserInfoCard = () => {
  const userInfo = {
    userName: 'Anzai',
    age: '18',
    introduction: 'Hello, my name id Anzai!',
    techStack: ['html', 'css', 'JavaScript', 'TypeScript', 'Vue', 'React', 'Node.js']
  }
  return (
    <div className={`${styles['user-info-card']}`}>
      <h3>个人信息</h3>
      <p>姓名：{userInfo.userName}</p>
      <p>年龄：{userInfo.age}</p>
      <p>介绍：{userInfo.introduction}</p>
      <p>技术栈：{userInfo.techStack.map((item) => (<span className={`${styles['tech-tag']}`} key={item}>{item}</span>))}</p>
    </div>
  )
}

export default UserInfoCard