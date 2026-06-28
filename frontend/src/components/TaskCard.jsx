const priorityStyles = {
  high: 'bg-rose-100 text-rose-700',
  medium: 'bg-amber-100 text-amber-700',
  low: 'bg-green-100 text-green-700',
}

function TaskCard({ task, onDelete, onToggle }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col gap-3">
      <div className="flex items-start justify-between gap-2">
        <h3 className={`text-sm font-semibold ${task.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-800'}`}>
          {task.title}
        </h3>
        <span className={`text-xs px-2 py-1 rounded-full font-medium flex-shrink-0 ${priorityStyles[task.priority]}`}>
          {task.priority}
        </span>
      </div>

      {task.description && (
        <p className="text-xs text-gray-500">{task.description}</p>
      )}

      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">
          Due: {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No date'}
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => onToggle(task._id)}
            className={`text-xs px-3 py-1 rounded-lg font-medium transition-colors
              ${task.status === 'completed'
                ? 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                : 'bg-blush-100 text-blush-500 hover:bg-blush-200'
              }`}
          >
            {task.status === 'completed' ? 'Undo' : 'Complete'}
          </button>
          <button
            onClick={() => onDelete(task._id)}
            className="text-xs px-3 py-1 rounded-lg bg-rose-50 text-rose-500 hover:bg-rose-100 font-medium transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default TaskCard