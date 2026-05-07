const mongoose = require('mongoose')

const jobSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  department: { type: String, trim: true },
  description: { type: String },
  requiredSkills: [{ type: String }],
  preferredSkills: [{ type: String }],
  location: { type: String, default: 'Remote' },
  salaryMin: { type: Number },
  salaryMax: { type: Number },
  experienceMin: { type: Number, default: 0 },
  experienceMax: { type: Number },
  educationRequired: { type: String },
  status: { type: String, enum: ['draft', 'active', 'closed'], default: 'active' },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  applicantCount: { type: Number, default: 0 },
}, { timestamps: true })

module.exports = mongoose.model('Job', jobSchema)
