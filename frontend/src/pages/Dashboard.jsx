import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import TaskCard from '../components/TaskCard'
import api from '../api/axios'

function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await api.get('/tasks')
        setTasks(res.data)
      } catch (err) {
        console.error('Failed to fetch tasks:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchTasks()
  }, [])

  const total = tasks.length
  const completed = tasks.filter(t => t.status === 'completed').length
  const pending = tasks.filter(t => t.status === 'pending').length
  const today = new Date().toISOString().split('T')[0]
  const dueToday = tasks.filter(t => t.dueDate?.split('T')[0] === today).length

  const handleToggle = async (id) => {
    const task = tasks.find(t => t._id === id)
    const newStatus = task.status === 'completed' ? 'pending' : 'completed'
    try {
      const res = await api.put(`/tasks/${id}`, { status: newStatus })
      setTasks(tasks.map(t => t._id === id ? res.data : t))
    } catch (err) {
      console.error('Failed to update task:', err)
    }
  }

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`)
      setTasks(tasks.filter(t => t._id !== id))
    } catch (err) {
      console.error('Failed to delete task:', err)
    }
  }

  const stats = [
    { label: 'Total Tasks', value: total, bg: 'bg-blush-100', text: 'text-blush-500' },
    { label: 'Completed', value: completed, bg: 'bg-green-50', text: 'text-green-600' },
    { label: 'Pending', value: pending, bg: 'bg-amber-50', text: 'text-amber-600' },
    { label: 'Due Today', value: dueToday, bg: 'bg-rose-50', text: 'text-rose-600' },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
          <p className="text-gray-500 text-sm mt-1">Here's what's on your plate</p>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-8">
          {stats.map(stat => (
            <div key={stat.label} className={`${stat.bg} rounded-2xl p-5`}>
              <p className="text-gray-500 text-xs font-medium">{stat.label}</p>
              <p className={`text-3xl font-bold mt-1 ${stat.text}`}>{stat.value}</p>
            </div>
          ))}
        </div>

        <h3 className="text-sm font-semibold text-gray-700 mb-4">All Tasks</h3>
        {loading ? (
          <p className="text-gray-400 text-sm">Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <p className="text-gray-400 text-sm">No tasks yet — create your first one in the Tasks page.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {tasks.map(task => (
              <TaskCard key={task._id} task={task} onToggle={handleToggle} onDelete={handleDelete} />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

export default Dashboard