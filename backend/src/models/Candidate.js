const mongoose = require('mongoose')

const candidateSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true, trim: true },
  phone: { type: String, trim: true },
  location: { type: String },
  resume: { type: mongoose.Schema.Types.ObjectId, ref: 'Resume' },
  appliedFor: { type: String }, // Job title string
  jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  skills: [{ type: String }],
  experience: { type: Number, default: 0 },
  education: { type: String },
  aiScore: { type: Number, min: 0, max: 100, default: 0 },
  matchPercentage: { type: Number, min: 0, max: 100, default: 0 },
  aiSummary: { type: String },
  status: {
    type: String,
    enum: ['screening', 'shortlisted', 'interview', 'hired', 'rejected'],
    default: 'screening',
  },
  tags: [{ type: String }],
  notes: { type: String },
  interviewDate: { type: Date },
}, { timestamps: true })

// Index for search
candidateSchema.index({ name: 'text', skills: 'text', appliedFor: 'text' })
candidateSchema.index({ aiScore: -1 })
candidateSchema.index({ status: 1 })
candidateSchema.index({ uploadedBy: 1 })

module.exports = mongoose.model('Candidate', candidateSchema)
