import { useState } from 'react'
import styles from '@/assets/styles/FormView.module.css'
const initialForm = {
  userName: '',
  email: '',
  gender: '',
  password: '',
  passwordEnsure: '',
  isUserNameBeenUsed: false
}

const FormView = () => {
  const [registerForm, setRegisterForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [users, setUsers] = useState([])

  const validate = (values) => {
    const next = {}
    if (!values.userName.trim()) next.userName = '请输入用户名'
    if (!values.email.trim()) next.email = '请输入邮箱'
    if (!values.gender) next.gender = '请选择性别'
    if (!values.password) next.password = '请输入密码'
    if (!values.passwordEnsure) next.passwordEnsure = '请确认密码'
    else if (values.passwordEnsure !== values.password) {
      next.passwordEnsure = '两次输入的密码不一致'
    }
    return next
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validate(registerForm)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length === 0) {
      console.log('提交：', registerForm)
      if (users.find((user) => user.userName === registerForm.userName)) {
        nextErrors.isUserNameBeenUsed = true
        return
      }
      setUsers((prev) => ([...prev, registerForm]))
    }
  }

  const handleReset = (e) => {
    e.preventDefault()
    setRegisterForm(initialForm)
    setErrors({})
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setRegisterForm((prev) => ({ ...prev, [name]: value }))
  }

  return (
    <>
      <div className={styles['register-form-container']}>
        <form onSubmit={handleSubmit}>
          <h2>注册</h2>

          <div className="form-username">
            <label htmlFor="username">用户名：</label>
            <input
              name="userName"
              id="username"
              type="text"
              placeholder="请输入用户名"
              value={registerForm.userName}
              onChange={handleChange}
            />
            {errors.userName && <p className={styles.error}>{errors.userName}</p>}
          </div>

          <div className="form-email">
            <label htmlFor="email">邮箱：</label>
            <input
              name="email"
              id="email"
              type="email"
              placeholder="请输入邮箱"
              value={registerForm.email}
              onChange={handleChange}
            />
            {errors.email && <p className={styles.error}>{errors.email}</p>}
          </div>

          <div className="form-gender">
            <label>性别</label>
            <label htmlFor="man">男</label>
            <input
              name="gender"
              id="man"
              type="radio"
              value="male"
              checked={registerForm.gender === 'male'}
              onChange={handleChange}
            />
            <label htmlFor="women">女</label>
            <input
              name="gender"
              id="women"
              type="radio"
              value="female"
              checked={registerForm.gender === 'female'}
              onChange={handleChange}
            />
            {errors.gender && <p className={styles.error}>{errors.gender}</p>}
          </div>

          <div className="form-password">
            <label htmlFor="password">密码：</label>
            <input
              name="password"
              id="password"
              type="password"
              placeholder="请输入密码"
              value={registerForm.password}
              onChange={handleChange}
            />
            {errors.password && <p className={styles.error}>{errors.password}</p>}
          </div>

          <div className="form-password-ensure">
            <label htmlFor="password-ensure">确认密码：</label>
            <input
              name="passwordEnsure"
              id="password-ensure"
              type="password"
              placeholder="请再次输入密码"
              value={registerForm.passwordEnsure}
              onChange={handleChange}
            />
            {errors.passwordEnsure && <p className={styles.error}>{errors.passwordEnsure}</p>}
          </div>

          <button type="submit">注册</button>
          <button type="button" onClick={handleReset}>重置</button>
          {errors.isUserNameBeenUsed && <p className={styles.error}>该用户名已被占用</p>}
        </form>
      </div>
      <div className="users-list">
        <h4>已注册用户</h4>
        <ul>
          {users.map((user) => (
            <p key={user.userName}>用户名：{user.userName}</p>
          ))}
        </ul>
      </div>
    </>

  )
}

export default FormView