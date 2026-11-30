import { useState } from "react"
import useDebounced from "./useDebounced"

const DebouncedInput = () => {
  const [inputVal, setInputVal] = useState('')
  const [debouncedVal] = useDebounced(inputVal, 500)
  return (
    <div className="border border-radius">
      <input type="text" placeholder="请输入" value={inputVal} onChange={(e) => setInputVal(e.target.value)} />
      <p>输入为：{debouncedVal}</p>
    </div>
  )
}

export default DebouncedInput