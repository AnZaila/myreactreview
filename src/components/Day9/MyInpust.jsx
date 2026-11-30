import { useRef } from "react"

const MyInput = () => {
  // useRef
  /*
  1、访问 DOM 节点
  2、修改不触发重渲染
  */
  const refInput = useRef(null)
  const onFocus = () => {
    refInput.current.focus()
  }

  return (
    <div className="border border-radius">
      <input ref={refInput} type="text" placeholder="请输入" />
      <button className="btn" onClick={onFocus}>聚焦输入框</button>
    </div>
  )
}

export default MyInput