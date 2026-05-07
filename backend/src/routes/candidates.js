const express = require('express')
const Candidate = require('../models/Candidate')
const { protect } = require('../middleware/auth')
const { asyncHandler } = require('../middleware/error')

const router = express.Router()

// GET /api/candidates — list with filters, sorting, pagination
router.get('/', protect, asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 20,
    status,
    minScore,
    maxScore,
    search,
    sortBy = 'aiScore',
    sortOrder = 'desc',
  } = req.query

  const filter = { uploadedBy: req.user._id }

  if (status) filter.status = status
  if (minScore || maxScore) {
    filter.aiScore = {}
    if (minScore) filter.aiScore.$gte = parseInt(minScore)
    if (maxScore) filter.aiScore.$lte = parseInt(maxScore)
  }
  if (search) {
    filter.$text = { $search: search }
  }

  const sort = {}
  sort[sortBy] = sortOrder === 'desc' ? -1 : 1

  const total = await Candidate.countDocuments(filter)
  const candidates = await Candidate.find(filter)
    .sort(sort)
    .skip((page - 1) * limit)
    .limit(parseInt(limit))
    .populate('resume', 'fileUrl aiScore extractedSkills')
    .lean()

  res.json({
    candidates,
    pagination: {
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit),
      limit: parseInt(limit),
    },
  })
}))

// GET /api/candidates/:id
router.get('/:id', protect, asyncHandler(async (req, res) => {
  const candidate = await Candidate.findOne({ _id: req.params.id, uploadedBy: req.user._id })
    .populate('resume')
    .populate('jobId', 'title requiredSkills')

  if (!candidate) {
    return res.status(404).json({ message: 'Candidate not found' })
  }

  res.json({ candidate })
}))

// PATCH /api/candidates/:id/status
router.patch('/:id/status', protect, asyncHandler(async (req, res) => {
  const { status } = req.body
  const valid = ['screening', 'shortlisted', 'interview', 'hired', 'rejected']

  if (!valid.includes(status)) {
    return res.status(400).json({ message: `Status must be one of: ${valid.join(', ')}` })
  }

  const candidate = await Candidate.findOneAndUpdate(
    { _id: req.params.id, uploadedBy: req.user._id },
    { status },
    { new: true }
  )

  if (!candidate) return res.status(404).json({ message: 'Candidate not found' })

  res.json({ candidate, message: `Status updated to ${status}` })
}))

// DELETE /api/candidates/:id
router.delete('/:id', protect, asyncHandler(async (req, res) => {
  const candidate = await Candidate.findOneAndDelete({
    _id: req.params.id,
    uploadedBy: req.user._id,
  })

  if (!candidate) return res.status(404).json({ message: 'Candidate not found' })

  res.json({ message: 'Candidate deleted successfully' })
}))

module.exports = router
