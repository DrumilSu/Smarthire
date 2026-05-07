const express = require('express')
const { body, validationResult } = require('express-validator')
const User = require('../models/User')
const { protect, generateToken } = require('../middleware/auth')
const { asyncHandler } = require('../middleware/error')

const router = express.Router()

const validate = (req, res, next) => {
  const errors = validationResult(req)
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg, errors: errors.array() })
  }
  next()
}

// POST /api/auth/register
router.post('/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
    body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters'),
  ],
  validate,
  asyncHandler(async (req, res) => {
    const { name, email, password, company } = req.body

    const exists = await User.findOne({ email })
    if (exists) {
      return res.status(409).json({ message: 'Email already registered' })
    }

    const user = await User.create({ name, email, password, company })
    const token = generateToken(user._id)

    res.status(201).json({
      message: 'Account created successfully',
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        company: user.company,
        role: user.role,
      },
    })
  })
)

// POST /api/auth/login
router.post('/login',
  [
    body('email').isEmail().withMessage('Valid email required').normalizeEmail(),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  validate,
  asyncHandler(async (req, res) => {
    const { email, password } = req.body

    const user = await User.findOne({ email }).select('+password')
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ message: 'Invalid email or password' })
    }

    if (!user.isActive) {
      return res.status(403).json({ message: 'Account has been deactivated' })
    }

    const token = generateToken(user._id)

    res.json({
      message: 'Login successful',
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        company: user.company,
        role: user.role,
      },
    })
  })
)

// GET /api/auth/me
router.get('/me', protect, asyncHandler(async (req, res) => {
  res.json({ user: req.user })
}))

// PUT /api/auth/profile
router.put('/profile', protect, asyncHandler(async (req, res) => {
  const { name, company, bio, title } = req.body
  const user = await User.findByIdAndUpdate(
    req.user._id,
    { name, company, bio, title },
    { new: true, runValidators: true }
  )
  res.json({ user })
}))

module.exports = router
