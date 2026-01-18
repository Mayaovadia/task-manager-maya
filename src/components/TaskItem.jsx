function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <input 
          type="checkbox" 
          checked={task.completed} 
          onChange={() => onToggle(task.id)}
        />
        <span>{task.text}</span>
      </div>
      <button className="delete-btn" onClick={() => onDelete(task.id)}>✕</button>
    </div>
  )
}

export default TaskItem