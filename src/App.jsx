

import { useState } from 'react'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')

  function addTask() {
    if (input === '') return
    setTasks([...tasks, { text: input, completed: false }])
    setInput('')
  }

  function toggleTask(index) {
    const updated = tasks.map((task, i) =>
      i === index ? { ...task, completed: !task.completed } : task
    )
    setTasks(updated)
  }

  function deleteTask(index) {
    const updated = tasks.filter((_, i) => i !== index)
    setTasks(updated)
  }

  return (
    <div className="container">
      <h1>✅ My Task Manager</h1>

      <div className="input-row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Nayi task likho..."
          onKeyDown={(e) => e.key === 'Enter' && addTask()}
        />
        <button onClick={addTask}>Add</button>
      </div>

      {tasks.length === 0 && (
        <p className="empty">Koi task nahi hai — kuch add karo! 🎯</p>
      )}

      <ul>
        {tasks.map((task, index) => (
          <li key={index}>
            <span style={{
              textDecoration: task.completed ? 'line-through' : 'none',
              color: task.completed ? '#aaa' : '#333'
            }}>
              {task.text}
            </span>
            <button onClick={() => toggleTask(index)}>✓</button>
            <button onClick={() => deleteTask(index)}>✗</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App