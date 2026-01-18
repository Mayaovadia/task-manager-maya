import { useState, useEffect } from 'react'
import './App.css'
import TaskInput from './components/TaskInput'
import TaskItem from './components/TaskItem'

function App() {
  // 1. טעינה מהזיכרון כשהאפליקציה עולה
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('my-tasks')
    return saved ? JSON.parse(saved) : []
  })

  // 2. שמירה לזיכרון בכל שינוי
  useEffect(() => {
    localStorage.setItem('my-tasks', JSON.stringify(tasks))
  }, [tasks])

  const addTask = (text) => {
    const newTask = { id: Date.now(), text, completed: false }
    setTasks([...tasks, newTask])
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  return (
    <div className="app-container">
      <h1>ניהול משימות</h1>
      <TaskInput onAddTask={addTask} />
      <div className="tasks-list">
        {tasks.map(task => (
          <TaskItem 
            key={task.id} 
            task={task} 
            onToggle={toggleTask} 
            onDelete={deleteTask} 
          />
        ))}
      </div>
    </div>
  )
}

export default App