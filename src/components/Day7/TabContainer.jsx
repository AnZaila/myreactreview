import TabContent from "./TabContent"
import { useState } from "react";

const TabContainer = () => {
  const [count, setCount] = useState(0);
  //
  const countAdd = () => {
    setCount((prev) => prev + 1)
  }
  return (
    <div className="tab-container  border-radius border">
      <h3>Tab Container</h3>
      <span>parentCount: {count}</span>
      <button onClick={countAdd}>点击+1</button>
      <TabContent title="内容区域" count={count} onAdd={countAdd}></TabContent>
    </div>
  )
}

export default TabContainer