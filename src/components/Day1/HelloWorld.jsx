/* export const HelloWorld = () => {
  return (
    <div>
      <h1>Hello World!</h1>
    </div>
  )
} */

/* 上面这种具名写法一般用于工具函数，按照官方，一般用default*/

function HelloWorld() {
  return (
    <div>
      <h1>Hello World!</h1>
    </div>
  );
}

export default HelloWorld