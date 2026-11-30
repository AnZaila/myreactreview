import { useEffect, useState } from "react"

const UseEffectCard = () => {
  //
  const [name, setName] = useState('Anzai');
  const [count, setCount] = useState(0)
  // 1、无数组
  useEffect(() => {
    console.log('每次渲染都会执行!')
  })
  // 2、空数组
  useEffect(() => {
    console.log('只在挂载时执行一次')
  }, [])
  // 3、有依赖数组
  useEffect(() => {
    console.log('名字变了')
  }, [name])
  // 4、清理函数
  useEffect(() => {
    // 1、
    const timer = setInterval(() => {
      console.log('Hello World!')
      setCount((prev) => prev + 1)
    }, 1000)
    // 2、
    function onResize() {
      console.log('窗口大小变了')
    }
    window.addEventListener('resize', onResize)
    onResize()
    // 必须返回一个清理函数
    return () => {
      // 1、
      clearInterval(timer)
      // 2、
      window.removeEventListener('resize', onResize)
    }
  }, [])
  // 想观察 count 的变化，在 effect 里监听，而不是在定时器里打印
  useEffect(() => {
    console.log('count 变成了：', count)
    document.title = count
  }, [count])
  //
  //
  const changeName = () => {
    setName(() => name + 1)
  }
  return (
    <div className="border border-radius">
      <h4>Hi, {name} </h4>
      <div>
        <button onClick={changeName}>click me change to name!</button>
      </div>
    </div>
  )
}


export default UseEffectCard