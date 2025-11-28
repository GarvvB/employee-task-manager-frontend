import { motion } from 'framer-motion'

const EmployeeList = ({ employees, tasks }) => {
  const getEmployeeTaskCount = (employeeId) => {
    return tasks.filter(task => task.employeeId === employeeId).length
  }

  return (
    <div className="space-y-4">
      {employees.map((employee, index) => (
        <motion.div
          key={employee.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
          className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-gray-800">{employee.name}</h3>
              <p className="text-sm text-gray-600">{employee.role}</p>
              <p className="text-xs text-gray-500 mt-1">{employee.email}</p>
            </div>
            <div className="bg-blue-100 text-blue-800 rounded-full w-10 h-10 flex items-center justify-center font-bold">
              {getEmployeeTaskCount(employee.id)}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default EmployeeList
