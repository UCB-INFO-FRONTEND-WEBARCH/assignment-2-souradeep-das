import { useState } from 'react'
import TaskForm from './components/TaskForm'
import TaskCounter from './components/TaskCounter'
import TaskList from './components/TaskList'
import './App.css'

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, text: "Call Mom", completed: false },
    { id: 2, text: "Buy the new issue of Scientific American", completed: false },
    { id: 3, text: "Return the textbook to Josie", completed: false },
    { id: 4, text: "Buy the new album by Rake", completed: false },
    { id: 5, text: "Buy a gift card for Dad", completed: false }
  ])
  const [filter, setFilter] = useState('all') // for task filtering (all/active/completed)
  const [currentSection, setCurrentSection] = useState('inbox') // for navigation (inbox/today/upcoming)
  const [showForm, setShowForm] = useState(false)

  const addTask = (taskText) => {
    const newTask = {
      id: Date.now(),
      text: taskText,
      completed: false
    }
    setTasks([...tasks, newTask])
    setShowForm(false)
  }

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const getFilteredTasks = () => {
    let sectionTasks = tasks;

    // Apply the filter (all/active/completed)
    switch (filter) {
      case 'active':
        return sectionTasks.filter(task => !task.completed)
      case 'completed':
        return sectionTasks.filter(task => task.completed)
      default:
        return sectionTasks
    }
  }

  const filteredTasks = getFilteredTasks()
  const completedCount = tasks.filter(task => task.completed).length

  return (
    <>
      <header className="main-header">
        <div className="header-left">
          <button className="menu-btn">
            <img src="assets/menu_icon.png" alt="Menu" className="menu-icon" />
          </button>
          <div className="search-container">
            <img src="assets/search_icon.png" alt="Search" className="search-icon" />
            <input type="text" placeholder="Quick find" className="search-input" />
          </div>
        </div>
        <div className="header-right">
          <TaskCounter completedCount={completedCount} totalCount={tasks.length} />
        </div>
      </header>

      <div className="container">
        <nav className="sidebar">
          <ul className="nav-list">
            <li className={`nav-item ${currentSection === 'inbox' ? 'active' : ''}`} onClick={() => setCurrentSection('inbox')}>
              <img src="assets/inbox_icon.png" alt="Inbox" className="nav-icon" />
              <span className="nav-text">Inbox</span>
              <span className="nav-count">{tasks.length}</span>
            </li>
            <li className={`nav-item ${currentSection === 'today' ? 'active' : ''}`} onClick={() => setCurrentSection('today')}>
              <img src="assets/calendar_icon.png" alt="Today" className="nav-icon" />
              <span className="nav-text">Today</span>
              <span className="nav-count">{tasks.filter(task => !task.completed).length}</span>
            </li>
            <li className={`nav-item ${currentSection === 'upcoming' ? 'active' : ''}`} onClick={() => setCurrentSection('upcoming')}>
              <img src="assets/upcoming_icon.png" alt="Upcoming" className="nav-icon" />
              <span className="nav-text">Upcoming</span>
            </li>
          </ul>
        </nav>

        <main className="main-content">
          <h1>
            {currentSection === 'inbox' ? 'Inbox' : 
             currentSection === 'today' ? 'Today' : 'Upcoming'}
          </h1>
          
          {/* Add Task Button */}
          <button 
            onClick={() => setShowForm(!showForm)}
            style={{
              backgroundColor: '#dc4c3e',
              color: 'white',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '4px',
              marginBottom: '20px',
              cursor: 'pointer'
            }}
          >
            {showForm ? 'Cancel' : '+ Add Task'}
          </button>

          {/* Task Form */}
          {showForm && <TaskForm onAddTask={addTask} />}

          {/* Filter Buttons */}
          <div style={{ marginBottom: '20px' }}>
            <button 
              onClick={() => setFilter('all')}
              style={{
                padding: '6px 12px',
                margin: '0 5px 0 0',
                backgroundColor: filter === 'all' ? '#dc4c3e' : '#f0f0f0',
                color: filter === 'all' ? 'white' : 'black',
                border: '1px solid #ddd',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              All
            </button>
            <button 
              onClick={() => setFilter('active')}
              style={{
                padding: '6px 12px',
                margin: '0 5px',
                backgroundColor: filter === 'active' ? '#dc4c3e' : '#f0f0f0',
                color: filter === 'active' ? 'white' : 'black',
                border: '1px solid #ddd',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              Active
            </button>
            <button 
              onClick={() => setFilter('completed')}
              style={{
                padding: '6px 12px',
                margin: '0 0 0 5px',
                backgroundColor: filter === 'completed' ? '#dc4c3e' : '#f0f0f0',
                color: filter === 'completed' ? 'white' : 'black',
                border: '1px solid #ddd',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '12px'
              }}
            >
              Completed
            </button>
          </div>

          <TaskList 
            tasks={filteredTasks} 
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        </main>
      </div>
    </>
  )
}

export default App
