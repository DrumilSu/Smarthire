const mongoose = require('mongoose')

const resumeSchema = new mongoose.Schema({
  candidate: { type: mongoose.Schema.Types.ObjectId, ref: 'Candidate' },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fileName: { type: String, required: true },
  fileUrl: { type: String, required: true },
  fileSize: { type: Number },
  mimeType: { type: String },
  parsedText: { type: String },
  extractedSkills: [{ type: String }],
  extractedExperience: { type: Number, default: 0 }, // years
  extractedEducation: { type: String },
  aiScore: { type: Number, min: 0, max: 100 },
  aiSummary: { type: String },
  processingStatus: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed'],
    default: 'pending'
  },
  scoreBreakdown: {
    skills: { type: Number, default: 0 },
    experience: { type: Number, default: 0 },
    education: { type: Number, default: 0 },
  },
  jobMatches: [{
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
    matchPercentage: Number,
    matchedSkills: [String],
    missingSkills: [String],
  }],
}, { timestamps: true })

module.exports = mongoose.model('Resume', resumeSchema)
