const jwt = require('jsonwebtoken')

function authMiddleware(req, res, next) {
  // Axios will send: Authorization: Bearer <token>
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'No token provided' })
  }

  const token = authHeader.split(' ')[1] // "Bearer xyz" → ["Bearer", "xyz"] → take xyz

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET)
    req.userId = decoded.userId // attach userId so routes can use it
    next() // move on to the actual route handler
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' })
  }
}

module.exports = authMiddleware