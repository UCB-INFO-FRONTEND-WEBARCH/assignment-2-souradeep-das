import { useState } from 'react'

function TaskForm({ onAddTask }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmedValue = inputValue.trim()
    
    if (trimmedValue) {
      onAddTask(trimmedValue)
      setInputValue('')
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Enter a new task..."
        style={{
          width: '70%',
          padding: '8px 12px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          marginRight: '10px',
          fontSize: '14px'
        }}
        autoFocus
      />
      <button 
        type="submit"
        style={{
          padding: '8px 16px',
          backgroundColor: '#dc4c3e',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontSize: '14px'
        }}
      >
        Add
      </button>
    </form>
  )
}

export default TaskForm