import { useState, useEffect } from 'react'
import Dashboard from './pages/Dashboard'
import mockDataJson from './data/mockData.json'

function App() {
  const [employees, setEmployees] = useState([])
  const [tasks, setTasks] = useState([])

  useEffect(() => {
    const savedData = localStorage.getItem('taskManagerData')
    if (savedData) {
      const { employees: savedEmployees, tasks: savedTasks } = JSON.parse(savedData)
      setEmployees(savedEmployees)
      setTasks(savedTasks)
    } else {
      setEmployees(mockDataJson.employees)
      setTasks(mockDataJson.tasks)
    }
  }, [])

  useEffect(() => {
    if (employees.length > 0 || tasks.length > 0) {
      localStorage.setItem('taskManagerData', JSON.stringify({ employees, tasks }))
    }
  }, [employees, tasks])

  const addTask = (newTask) => {
    const task = {
      ...newTask,
      id: tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1
    }
    setTasks([...tasks, task])
  }

  const updateTask = (taskId, updates) => {
    setTasks(tasks.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Dashboard 
        employees={employees}
        tasks={tasks}
        onAddTask={addTask}
        onUpdateTask={updateTask}
      />
    </div>
  )
}

export default App
