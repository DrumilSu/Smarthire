const express = require('express')
const Candidate = require('../models/Candidate')
const Resume = require('../models/Resume')
const Job = require('../models/Job')
const { protect } = require('../middleware/auth')
const { asyncHandler } = require('../middleware/error')

const router = express.Router()

// GET /api/analytics/dashboard
router.get('/dashboard', protect, asyncHandler(async (req, res) => {
  const userId = req.user._id

  const [
    totalCandidates,
    screened,
    shortlisted,
    interview,
    hired,
    rejected,
    avgScoreResult,
    topSkills,
    recentCandidates,
  ] = await Promise.all([
    Candidate.countDocuments({ uploadedBy: userId }),
    Candidate.countDocuments({ uploadedBy: userId, status: 'screening' }),
    Candidate.countDocuments({ uploadedBy: userId, status: 'shortlisted' }),
    Candidate.countDocuments({ uploadedBy: userId, status: 'interview' }),
    Candidate.countDocuments({ uploadedBy: userId, status: 'hired' }),
    Candidate.countDocuments({ uploadedBy: userId, status: 'rejected' }),
    Candidate.aggregate([
      { $match: { uploadedBy: userId } },
      { $group: { _id: null, avgScore: { $avg: '$aiScore' } } },
    ]),
    Candidate.aggregate([
      { $match: { uploadedBy: userId } },
      { $unwind: '$skills' },
      { $group: { _id: '$skills', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 10 },
      { $project: { skill: '$_id', count: 1, _id: 0 } },
    ]),
    Candidate.find({ uploadedBy: userId }).sort({ createdAt: -1 }).limit(5).select('name status aiScore createdAt'),
  ])

  const pipelineStages = [
    { name: 'Screening', value: screened, color: '#3b82f6' },
    { name: 'Shortlisted', value: shortlisted, color: '#6366f1' },
    { name: 'Interview', value: interview, color: '#8b5cf6' },
    { name: 'Hired', value: hired, color: '#22c55e' },
    { name: 'Rejected', value: rejected, color: '#ef4444' },
  ]

  res.json({
    totalCandidates,
    screened,
    shortlisted,
    hired,
    rejected,
    avgScore: Math.round((avgScoreResult[0]?.avgScore || 0) * 10) / 10,
    topSkills,
    pipelineStages,
    recentCandidates,
  })
}))

// GET /api/analytics/hiring — time-series data
router.get('/hiring', protect, asyncHandler(async (req, res) => {
  const { period = '6' } = req.query
  const months = parseInt(period)
  const startDate = new Date()
  startDate.setMonth(startDate.getMonth() - months)

  const data = await Candidate.aggregate([
    {
      $match: {
        uploadedBy: req.user._id,
        createdAt: { $gte: startDate },
      },
    },
    {
      $group: {
        _id: {
          year: { $year: '$createdAt' },
          month: { $month: '$createdAt' },
        },
        applications: { $sum: 1 },
        shortlisted: {
          $sum: { $cond: [{ $in: ['$status', ['shortlisted', 'interview', 'hired']] }, 1, 0] },
        },
        hires: {
          $sum: { $cond: [{ $eq: ['$status', 'hired'] }, 1, 0] },
        },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
    {
      $project: {
        month: {
          $dateToString: {
            format: '%b',
            date: {
              $dateFromParts: { year: '$_id.year', month: '$_id.month', day: 1 }
            }
          }
        },
        applications: 1,
        shortlisted: 1,
        hires: 1,
        _id: 0,
      },
    },
  ])

  res.json({ data })
}))

// GET /api/analytics/skills
router.get('/skills', protect, asyncHandler(async (req, res) => {
  const skills = await Candidate.aggregate([
    { $match: { uploadedBy: req.user._id } },
    { $unwind: '$skills' },
    { $group: { _id: '$skills', count: { $sum: 1 } } },
    { $sort: { count: -1 } },
    { $limit: 20 },
    { $project: { skill: '$_id', count: 1, _id: 0 } },
  ])

  res.json({ skills })
}))

module.exports = router
