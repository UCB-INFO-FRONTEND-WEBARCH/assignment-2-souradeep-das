function TaskCounter({ completedCount, totalCount }) {
  return (
    <div className="task-counter">
      <img src="assets/check_icon.png" alt="Check" className="check-icon" />
      <span>{completedCount}/{totalCount}</span>
    </div>
  )
}

export default TaskCounter