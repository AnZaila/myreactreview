/*
 * @Author: Anzai anzai0304@163.com
 * @Date: 2026-11-16 15:47:39
 * @LastEditors: Anzai anzai0304@163.com
 * @LastEditTime: 2026-11-16 15:59:14
 * @FilePath: \MyReact\src\components\Day4\WelCome.jsx
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import styles from '@/assets/styles/WelCome.module.css'
const WelCome = ( props ) => {
  return (
    <div className={`${styles['welcome-contaienr']}`}>
      <h3>欢迎：{ props.userInfo.name }</h3>
    </div>
  )
}

export default WelCome