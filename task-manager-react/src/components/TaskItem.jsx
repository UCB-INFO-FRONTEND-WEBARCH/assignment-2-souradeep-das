function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="task-item">
      <input
        type="checkbox"
        id={`task-${task.id}`}
        className="task-checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
      />
      <label htmlFor={`task-${task.id}`} className="task-label">
        {task.text}
      </label>
      <button 
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
        style={{
          background: 'none',
          border: 'none',
          color: '#dc4c3e',
          cursor: 'pointer',
          fontSize: '18px',
          padding: '4px 8px',
          marginLeft: 'auto',
          opacity: '0',
          transition: 'opacity 0.2s'
        }}
        onMouseEnter={(e) => e.target.style.opacity = '1'}
        onMouseLeave={(e) => e.target.style.opacity = '0'}
      >
        ×
      </button>
    </li>
  )
}

export default TaskItem