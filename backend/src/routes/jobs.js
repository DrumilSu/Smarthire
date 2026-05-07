const express = require('express')
const Job = require('../models/Job')
const { protect } = require('../middleware/auth')
const { asyncHandler } = require('../middleware/error')

const router = express.Router()

router.get('/', protect, asyncHandler(async (req, res) => {
  const jobs = await Job.find({ createdBy: req.user._id }).sort({ createdAt: -1 })
  res.json({ jobs })
}))

router.post('/', protect, asyncHandler(async (req, res) => {
  const job = await Job.create({ ...req.body, createdBy: req.user._id })
  res.status(201).json({ job })
}))

router.get('/:id', protect, asyncHandler(async (req, res) => {
  const job = await Job.findOne({ _id: req.params.id, createdBy: req.user._id })
  if (!job) return res.status(404).json({ message: 'Job not found' })
  res.json({ job })
}))

router.put('/:id', protect, asyncHandler(async (req, res) => {
  const job = await Job.findOneAndUpdate(
    { _id: req.params.id, createdBy: req.user._id },
    req.body,
    { new: true, runValidators: true }
  )
  if (!job) return res.status(404).json({ message: 'Job not found' })
  res.json({ job })
}))

router.delete('/:id', protect, asyncHandler(async (req, res) => {
  const job = await Job.findOneAndDelete({ _id: req.params.id, createdBy: req.user._id })
  if (!job) return res.status(404).json({ message: 'Job not found' })
  res.json({ message: 'Job deleted' })
}))

module.exports = router
