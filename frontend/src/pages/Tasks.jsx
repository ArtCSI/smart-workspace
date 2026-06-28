import { useState, useEffect } from 'react'
import Sidebar from '../components/Sidebar'
import TaskCard from '../components/TaskCard'
import api from '../api/axios'

const filters = ['all', 'pending', 'completed', 'high']

function Tasks() {
  const [tasks, setTasks] = useState([])
  const [activeFilter, setActiveFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)
  const [newTask, setNewTask] = useState({
    title: '', description: '', priority: 'medium', dueDate: ''
  })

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

  const filtered = tasks.filter(t => {
    if (activeFilter === 'all') return true
    if (activeFilter === 'high') return t.priority === 'high'
    return t.status === activeFilter
  })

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

  const handleCreate = async (e) => {
    e.preventDefault()
    try {
      const res = await api.post('/tasks', newTask)
      setTasks([res.data, ...tasks])
      setNewTask({ title: '', description: '', priority: 'medium', dueDate: '' })
      setShowForm(false)
    } catch (err) {
      console.error('Failed to create task:', err)
    }
  }

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar />
      <main className="ml-64 flex-1 p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Tasks</h2>
            <p className="text-gray-500 text-sm mt-1">{tasks.length} total tasks</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="bg-blush-400 hover:bg-blush-500 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
          >
            + New Task
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleCreate} className="bg-white rounded-2xl p-6 mb-6 shadow-sm border border-gray-100 flex flex-col gap-4">
            <h3 className="text-sm font-semibold text-gray-700">Create New Task</h3>
            <input
              type="text" placeholder="Task title *" required
              value={newTask.title}
              onChange={e => setNewTask({ ...newTask, title: e.target.value })}
              className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blush-300 bg-gray-50"
            />
            <input
              type="text" placeholder="Description (optional)"
              value={newTask.description}
              onChange={e => setNewTask({ ...newTask, description: e.target.value })}
              className="border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blush-300 bg-gray-50"
            />
            <div className="flex gap-3">
              <select
                value={newTask.priority}
                onChange={e => setNewTask({ ...newTask, priority: e.target.value })}
                className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blush-300 bg-gray-50"
              >
                <option value="low">Low priority</option>
                <option value="medium">Medium priority</option>
                <option value="high">High priority</option>
              </select>
              <input
                type="date"
                value={newTask.dueDate}
                onChange={e => setNewTask({ ...newTask, dueDate: e.target.value })}
                className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blush-300 bg-gray-50"
              />
            </div>
            <div className="flex gap-3">
              <button type="submit" className="flex-1 bg-blush-400 hover:bg-blush-500 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors">
                Create Task
              </button>
              <button type="button" onClick={() => setShowForm(false)} className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-semibold py-2.5 rounded-xl transition-colors">
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="flex gap-2 mb-6">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium capitalize transition-colors
                ${activeFilter === f
                  ? 'bg-blush-400 text-white'
                  : 'bg-white text-gray-500 hover:bg-gray-100 border border-gray-100'
                }`}
            >
              {f === 'high' ? 'High Priority' : f}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-gray-400 text-sm">Loading tasks...</p>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.length === 0
              ? <div className="text-center py-12 text-gray-400 text-sm">No tasks found</div>
              : filtered.map(task => (
                  <TaskCard key={task._id} task={task} onToggle={handleToggle} onDelete={handleDelete} />
                ))
            }
          </div>
        )}
      </main>
    </div>
  )
}

export default Tasks