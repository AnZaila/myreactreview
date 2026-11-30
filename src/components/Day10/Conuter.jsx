import useCOunter from "./useLCounter"

const Counter = () => {
  const [count, startCountDown] = useCOunter()
  return (
    <div className="border border-radius">
      <button disabled={count > 0} className="btn btn-primary-blue" onClick={startCountDown}>{count > 0 ? count : '获取验证码'}</button>
    </div>
  )
}

export default Counter