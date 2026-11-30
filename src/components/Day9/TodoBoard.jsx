import { useState } from "react"
import { useReducer } from "react"

const todoReducer = (state, action) => {
  switch (action.type) {
    case "add": {
      // const isExist = state.find((item) =>
      //   item.title === action.title
      // )
      // console.log(isExist)
      // if (isExist) {
      //   alert('该待办已存在！')
      //   return state
      // }
      // 不要有副作用 ↑
      return [
        ...state,
        { 'id': action.id, title: action.title, done: false }
      ]
    }
    case "delete": return state.filter((item) =>
      item.id !== action.id
    )
    case "done": return state.map(todo =>
      todo.id === action.id ? { ...todo, done: true } : todo
    )
    default:
      throw new Error(`未知的type: ${action.type}`)
  }
}
const initialTodoList = []

const TodoBoard = () => {
  const [initialTodoLists, dispatch] = useReducer(todoReducer, initialTodoList)
  //
  const [todoTitle, setTodoTtle] = useState('')
  // add
  const addTodo = (title) => {
    const isExist = initialTodoLists.find((item) =>
      item.title === title
    )
    if (isExist) {
      alert('该待办已存在！')
      return
    }
    setTodoTtle(() => '')
    dispatch({ type: 'add', id: crypto.randomUUID(), title: todoTitle })
  }
  // delete 
  const deleteTodo = (id) => {
    dispatch({ type: 'delete', id })
  }
  // done
  const TodoDone = (id) => {
    dispatch({ type: 'done', id })
  }
  return (
    <div className="border border-radius">
      <input type="text" placeholder="请输入待办名" value={todoTitle} onChange={(e) => setTodoTtle(e.target.value)} />
      <button onClick={() => addTodo(todoTitle)}>添加</button>
      <ul>
        {initialTodoLists.map((todo) =>
          <li key={todo.id}>{todo.title} <button onClick={() => deleteTodo(todo.id)}>删除</button><button disabled={todo.done} onClick={() => TodoDone(todo.id)}>完成</button></li>
        )}
      </ul>
    </div>
  )
}

export default TodoBoard