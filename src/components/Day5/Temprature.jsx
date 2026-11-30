import styles from '@/assets/styles/Temprature.module.css'
import { useState } from 'react'

const Temprature = () => {
  const [celsius, setCelsius] = useState(0)
  const fahrenheit =
    celsius === '' || isNaN(Number(celsius))
      ? ''
      : (Number(celsius) * 1.8 + 32).toFixed(1)
  return (
    <div className={`${styles['temprature-wrap']}`}>
      <input type="text" placeholder="请输入摄氏度" value={celsius} onChange={(e) => setCelsius(e.target.value)} /> <span>华氏度：{fahrenheit}</span>
    </div>
  )
}

export default Temprature