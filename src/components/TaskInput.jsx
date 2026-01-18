import { useState } from 'react'

function TaskInput({ onAddTask }) {
  const [text, setText] = useState('')

  const handleClick = () => {
    if (text) {
      onAddTask(text)
      setText('')
    }
  }

  return (
    <div className="input-group">
      <input 
        className="task-input"
        type="text" 
        placeholder="מה המשימה?" 
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="add-btn" onClick={handleClick}>הוסף</button>
    </div>
  )
}

export default TaskInput