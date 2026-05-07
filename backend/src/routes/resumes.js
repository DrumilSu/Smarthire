const express = require('express')
const multer = require('multer')
const path = require('path')
const fs = require('fs').promises
const pdf = require('pdf-parse')
const mammoth = require('mammoth')
const { v4: uuidv4 } = require('uuid')
const Resume = require('../models/Resume')
const Candidate = require('../models/Candidate')
const Job = require('../models/Job')
const { protect } = require('../middleware/auth')
const { asyncHandler } = require('../middleware/error')
const { parseResumeWithAI, scoreCandidate, calculateFallbackScore } = require('../services/aiService')

const router = express.Router()

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, '../../uploads'))
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname)
    cb(null, `resume_${uuidv4()}${ext}`)
  },
})

const upload = multer({
  storage,
  limits: { fileSize: parseInt(process.env.MAX_FILE_SIZE) || 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx', '.txt']
    const ext = path.extname(file.originalname).toLowerCase()
    if (allowed.includes(ext)) {
      cb(null, true)
    } else {
      cb(new Error('Only PDF, DOC, DOCX, and TXT files allowed'))
    }
  },
})

// Extract text from file
async function extractText(filePath, mimeType) {
  const ext = path.extname(filePath).toLowerCase()
  try {
    if (ext === '.pdf') {
      const buffer = await fs.readFile(filePath)
      const data = await pdf(buffer)
      return data.text
    } else if (ext === '.docx') {
      const result = await mammoth.extractRawText({ path: filePath })
      return result.value
    } else if (ext === '.txt') {
      return await fs.readFile(filePath, 'utf8')
    }
    return ''
  } catch (err) {
    console.error('Text extraction error:', err)
    return ''
  }
}

// Ensure uploads directory exists
async function ensureUploadsDir() {
  const dir = path.join(__dirname, '../../uploads')
  await fs.mkdir(dir, { recursive: true })
}

// POST /api/resumes/upload
router.post('/upload', protect, upload.single('resume'), asyncHandler(async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' })
  }

  await ensureUploadsDir()

  const { jobId } = req.body
  const filePath = req.file.path

  // Extract text from resume
  const parsedText = await extractText(filePath, req.file.mimetype)

  // Create resume record
  const resumeDoc = await Resume.create({
    uploadedBy: req.user._id,
    fileName: req.file.originalname,
    fileUrl: `/uploads/${req.file.filename}`,
    fileSize: req.file.size,
    mimeType: req.file.mimetype,
    parsedText,
    processingStatus: 'processing',
  })

  // Parse with AI (or fallback)
  let parsedData = {}
  let scoreData = {}
  let job = null

  try {
    if (process.env.OPENAI_API_KEY && parsedText.length > 50) {
      parsedData = await parseResumeWithAI(parsedText)
    } else {
      // Fallback: basic extraction
      parsedData = {
        name: req.body.candidateName || 'Unknown Candidate',
        email: req.body.candidateEmail || '',
        skills: [],
        experience_years: 0,
        education: 'Not specified',
        summary: 'Resume parsing in progress.',
      }
    }

    if (jobId) {
      job = await Job.findById(jobId)
    }

    if (job && process.env.OPENAI_API_KEY) {
      scoreData = await scoreCandidate(parsedData, job)
    } else if (job) {
      scoreData = calculateFallbackScore(parsedData, job)
    } else {
      scoreData = { overallScore: 0, matchPercentage: 0, matchedSkills: [], missingSkills: [], aiSummary: parsedData.summary }
    }

    // Update resume
    await Resume.findByIdAndUpdate(resumeDoc._id, {
      extractedSkills: parsedData.skills || [],
      extractedExperience: parsedData.experience_years || 0,
      extractedEducation: parsedData.education,
      aiScore: scoreData.overallScore || 0,
      aiSummary: scoreData.aiSummary,
      scoreBreakdown: {
        skills: scoreData.skillsScore || 0,
        experience: scoreData.experienceScore || 0,
        education: scoreData.educationScore || 0,
      },
      processingStatus: 'completed',
    })

    // Create candidate record
    const candidate = await Candidate.create({
      name: parsedData.name || 'Unknown',
      email: parsedData.email || '',
      phone: parsedData.phone || '',
      location: parsedData.location || '',
      resume: resumeDoc._id,
      uploadedBy: req.user._id,
      jobId: jobId || null,
      appliedFor: job?.title || '',
      skills: parsedData.skills || [],
      experience: parsedData.experience_years || 0,
      education: parsedData.education || '',
      aiScore: scoreData.overallScore || 0,
      matchPercentage: scoreData.matchPercentage || 0,
      aiSummary: scoreData.aiSummary || '',
    })

    // Update job applicant count
    if (jobId) {
      await Job.findByIdAndUpdate(jobId, { $inc: { applicantCount: 1 } })
    }

    res.status(201).json({
      message: 'Resume uploaded and analyzed successfully',
      resume: resumeDoc,
      candidate,
      score: scoreData,
    })

  } catch (aiError) {
    console.error('AI processing error:', aiError)
    await Resume.findByIdAndUpdate(resumeDoc._id, { processingStatus: 'failed' })

    res.status(500).json({
      message: 'Resume uploaded but AI processing failed',
      resume: resumeDoc,
      error: aiError.message,
    })
  }
}))

// POST /api/resumes/analyze — Re-analyze existing resume
router.post('/analyze', protect, asyncHandler(async (req, res) => {
  const { resumeId, jobId } = req.body

  if (!resumeId || !jobId) {
    return res.status(400).json({ message: 'resumeId and jobId are required' })
  }

  const resume = await Resume.findOne({ _id: resumeId, uploadedBy: req.user._id })
  if (!resume) return res.status(404).json({ message: 'Resume not found' })

  const job = await Job.findById(jobId)
  if (!job) return res.status(404).json({ message: 'Job not found' })

  let scoreData

  if (process.env.OPENAI_API_KEY && resume.parsedText) {
    const parsedData = {
      skills: resume.extractedSkills,
      experience_years: resume.extractedExperience,
      education: resume.extractedEducation,
    }
    scoreData = await scoreCandidate(parsedData, job)
  } else {
    scoreData = calculateFallbackScore({
      skills: resume.extractedSkills,
      experience_years: resume.extractedExperience,
      education: resume.extractedEducation,
    }, job)
  }

  await Resume.findByIdAndUpdate(resumeId, { aiScore: scoreData.overallScore, aiSummary: scoreData.aiSummary })

  res.json({ score: scoreData })
}))

// GET /api/resumes/:id
router.get('/:id', protect, asyncHandler(async (req, res) => {
  const resume = await Resume.findOne({ _id: req.params.id, uploadedBy: req.user._id })
  if (!resume) return res.status(404).json({ message: 'Resume not found' })
  res.json({ resume })
}))

module.exports = router
