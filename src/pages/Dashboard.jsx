import { useState } from 'react'
import StatsCard from '../components/StatsCard'
import EmployeeList from '../components/EmployeeList'
import TaskList from '../components/TaskList'
import Filters from '../components/Filters'
import AddTaskModal from '../components/AddTaskModal'

const Dashboard = ({ employees, tasks, onAddTask, onUpdateTask }) => {
  const [statusFilter, setStatusFilter] = useState('All')
  const [employeeFilter, setEmployeeFilter] = useState('All')
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredTasks = tasks.filter(task => {
    const matchesStatus = statusFilter === 'All' || task.status === statusFilter
    const matchesEmployee = employeeFilter === 'All' || task.employeeId === parseInt(employeeFilter)
    return matchesStatus && matchesEmployee
  })

  const totalTasks = tasks.length
  const completedTasks = tasks.filter(t => t.status === 'Completed').length
  const inProgressTasks = tasks.filter(t => t.status === 'In Progress').length
  const pendingTasks = tasks.filter(t => t.status === 'Pending').length
  const completionRate = totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <h1 className="text-3xl font-bold text-gray-800">Employee Task Manager</h1>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard title="Total Tasks" value={totalTasks} color="blue" />
          <StatsCard title="Completed" value={completedTasks} color="green" />
          <StatsCard title="In Progress" value={inProgressTasks} color="yellow" />
          <StatsCard title="Completion Rate" value={`${completionRate}%`} color="purple" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">Tasks</h2>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
                >
                  + Add Task
                </button>
              </div>
              <Filters
                statusFilter={statusFilter}
                employeeFilter={employeeFilter}
                employees={employees}
                onStatusChange={setStatusFilter}
                onEmployeeChange={setEmployeeFilter}
              />
              <TaskList 
                tasks={filteredTasks} 
                employees={employees}
                onUpdateTask={onUpdateTask}
              />
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Employees</h2>
              <EmployeeList employees={employees} tasks={tasks} />
            </div>
          </div>
        </div>
      </main>

      {isModalOpen && (
        <AddTaskModal
          employees={employees}
          onClose={() => setIsModalOpen(false)}
          onAddTask={onAddTask}
        />
      )}
    </div>
  )
}

export default Dashboard
