const express = require('express')
const Task = require('../models/Task')
const authMiddleware = require('../middleware/authMiddleware')

const router = express.Router()

// Every route below requires a valid token — applied to the whole router at once
router.use(authMiddleware)

// GET /api/tasks?status=pending&priority=high
router.get('/', async (req, res) => {
  try {
    const { status, priority } = req.query
    const filter = { userId: req.userId } // only this user's tasks, always

    if (status) filter.status = status
    if (priority) filter.priority = priority

    const tasks = await Task.find(filter).sort({ createdAt: -1 })
    res.json(tasks)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// POST /api/tasks
router.post('/', async (req, res) => {
  try {
    const task = await Task.create({ ...req.body, userId: req.userId })
    res.status(201).json(task)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// PUT /api/tasks/:id
router.put('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
    if (!task) return res.status(404).json({ message: 'Task not found' })

    // Ownership check — 🔑 prevents User A from editing User B's tasks
    if (task.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    // If marking as completed, stamp the time
    if (req.body.status === 'completed' && task.status !== 'completed') {
      req.body.completedAt = new Date()
    }

    const updated = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true })
    res.json(updated)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

// DELETE /api/tasks/:id
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id)
    if (!task) return res.status(404).json({ message: 'Task not found' })

    if (task.userId.toString() !== req.userId) {
      return res.status(403).json({ message: 'Not authorized' })
    }

    await Task.findByIdAndDelete(req.params.id)
    res.json({ message: 'Task deleted' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
})

module.exports = router