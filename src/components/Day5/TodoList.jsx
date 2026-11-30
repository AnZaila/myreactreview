// /*
//  * @Author: Anzai anzai0304@163.com
//  * @Date: 2026-11-16 17:44:17
//  * @LastEditors: Anzai anzai0304@163.com
//  * @LastEditTime: 2026-11-16 18:29:47
//  * @FilePath: \MyReact\src\components\Day5\TodoList.jsx
//  * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
//  */
// import styles from '@/assets/styles/TodoList.module.css'
// import { useState } from 'react'

// const TodoList = () => {
//   const list = [
//     {
//       id: '01',
//       title: '学习React',
//       done: false,
//     },
//     {
//       id: '02',
//       title: '学习Vue',
//       done: true,
//     },
//     {
//       id: '03',
//       title: '学习Java',
//       done: false,
//     }
//   ]
//   const [todoList, setTodoList] = useState(list)
//   // newTodo
//   const [newTodo, setNewTodo] = useState('')
//   // add
//   const addTodo = (title) => {
//     if (title) {
//       setTodoList([...todoList, {
//         id: Math.random().toString(),
//         title
//       }])
//       setNewTodo('')
//     } else {
//       alert('请输入合法字符串！')
//     }
//   }
//   // delete
//   const deleteTodo = (id) => {
//     const filteredList = todoList.filter((item) => item.id !== id)
//     setTodoList([...filteredList])
//   }
//   // done
//   const markDone = (id) => {
//     setTodoList((prev) =>
//       prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
//     )
//   }
//   // 
//   return (
//     <div className={`${styles['todo-list-container']}`}>
//       <h2>今日待办</h2>
//       <div>
//         <input type="text" placeholder='请输入今日待办' value={newTodo} onChange={(e) => setNewTodo(e.target.value)} />
//         <button onClick={() => addTodo(newTodo)}> + 增加</button>
//       </div>
//       {todoList.length ? <ul className="todo-list">
//         {todoList.map((item) => (
//           <li key={item.id} className={styles['todo-list-item']}>
//             <span className={styles['todo-lidt-item__title']}>{item.title}</span>
//             <button onClick={() => deleteTodo(item.id)} className={`${styles.btn} ${styles['todo-delete-btn']}`}>- 删除</button>
//             {item.done ? <button disabled>已完成</button> : <button onClick={() => markDone(item.id)} className={`${styles['todo-check-btn']} ${styles['btn']}`}>标记完成</button>}

//           </li>
//         ))}

//       </ul> : <p>暂无待办事项</p>}

//     </div>
//   )
// }

// export default TodoList

import styles from '@/assets/styles/TodoList.module.css'
import { useState } from 'react'
import clsx from 'clsx'

const initialList = [
  { id: '01', title: '学习React', done: false },
  { id: '02', title: '学习Vue', done: true },
  { id: '03', title: '学习Java', done: false },
]

const TodoList = () => {
  const [todoList, setTodoList] = useState(initialList)
  const [newTodo, setNewTodo] = useState('')

  // 编辑相关状态
  const [editingId, setEditingId] = useState(null) // 当前编辑的 id，null 表示没有在编辑
  const [editingTitle, setEditingTitle] = useState('') // 编辑中的临时标题

  const addTodo = (title) => {
    const trimmed = title.trim()
    if (!trimmed) {
      alert('请输入合法字符串！')
      return
    }
    setTodoList((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: trimmed, done: false },
    ])
    setNewTodo('')
  }

  const deleteTodo = (id) => {
    setTodoList((prev) => prev.filter((item) => item.id !== id))
    // 如果删的正好是正在编辑的那条，退出编辑状态
    if (editingId === id) {
      setEditingId(null)
      setEditingTitle('')
    }
  }

  const markDone = (id) => {
    setTodoList((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )
  }

  // 进入编辑：记录 id 和当前标题
  const startEdit = (item) => {
    setEditingId(item.id)
    setEditingTitle(item.title)
  }

  // 取消编辑
  const cancelEdit = () => {
    setEditingId(null)
    setEditingTitle('')
  }

  // 保存编辑
  const saveEdit = (id) => {
    const trimmed = editingTitle.trim()
    if (!trimmed) {
      alert('标题不能为空！')
      return
    }
    setTodoList((prev) =>
      prev.map((t) => (t.id === id ? { ...t, title: trimmed } : t)),
    )
    setEditingId(null)
    setEditingTitle('')
  }

  return (
    <div className={styles['todo-list-container']}>
      <h2>今日待办</h2>
      <div>
        <input
          type="text"
          placeholder="请输入今日待办"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addTodo(newTodo)}
        />
        <button type="button" onClick={() => addTodo(newTodo)}>+ 增加</button>
      </div>

      {todoList.length ? (
        <ul className={styles['todo-list']}>
          {todoList.map((item) => (
            <li key={item.id} className={styles['todo-list-item']}>
              {editingId === item.id ? (
                // 编辑态
                <>
                  <input
                    type="text"
                    value={editingTitle}
                    onChange={(e) => setEditingTitle(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit(item.id)
                      if (e.key === 'Escape') cancelEdit()
                    }}
                    autoFocus
                  />
                  <button type="button" onClick={() => saveEdit(item.id)}>保存</button>
                  <button type="button" onClick={cancelEdit}>取消</button>
                </>
              ) : (
                // 展示态
                <>
                  <span className={styles['todo-list-item__title']}>{item.title}</span>
                  <button type="button" onClick={() => startEdit(item)}>编辑</button>
                  <button
                    type="button"
                    onClick={() => deleteTodo(item.id)}
                    className={clsx(styles.btn, styles['todo-delete-btn'])}
                  >
                    - 删除
                  </button>
                  {item.done ? (
                    <button type="button" disabled>已完成</button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => markDone(item.id)}
                      className={clsx(styles.btn, styles['todo-check-btn'])}
                    >
                      标记完成
                    </button>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>暂无待办事项</p>
      )}
    </div>
  )
}

export default TodoList