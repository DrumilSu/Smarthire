import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowLeft, Mail, Phone, MapPin, Briefcase, GraduationCap,
  Bot, TrendingUp, Star, Download, MessageSquare, ChevronRight,
  Award, Check, Calendar, ExternalLink, Zap
} from 'lucide-react'
import { MOCK_CANDIDATES } from '../lib/mockData'
import { getInitials, getAvatarGradient, getStatusClass, getStatusLabel, getScoreClass, formatDate } from '../lib/utils'

function SkillMatchBar({ skill, match }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-slate-300 w-28 truncate">{skill}</span>
      <div className="flex-1 progress-bar">
        <motion.div
          className="progress-fill"
          initial={{ width: 0 }}
          animate={{ width: `${match}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </div>
      <span className="text-xs text-slate-400 w-10 text-right">{match}%</span>
    </div>
  )
}

export default function CandidateDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const candidate = MOCK_CANDIDATES.find(c => c._id === id) || MOCK_CANDIDATES[0]

  const skillMatches = candidate.skills.map((skill, i) => ({
    skill,
    match: Math.floor(60 + Math.random() * 40),
  })).sort((a, b) => b.match - a.match)

  const scoreBreakdown = [
    { label: 'Technical Skills', score: Math.round(candidate.aiScore * 0.4), maxScore: 40, color: 'from-primary-500 to-accent-500' },
    { label: 'Experience', score: Math.round(candidate.aiScore * 0.35), maxScore: 35, color: 'from-emerald-500 to-teal-600' },
    { label: 'Education', score: Math.round(candidate.aiScore * 0.25), maxScore: 25, color: 'from-amber-500 to-orange-600' },
  ]

  return (
    <div className="space-y-6 max-w-5xl">
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Candidates
      </button>

      {/* Hero Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
      >
        <div className="flex flex-col sm:flex-row items-start gap-6">
          {/* Avatar */}
          <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${getAvatarGradient(candidate.name)} flex items-center justify-center text-white text-2xl font-bold shadow-glow-sm flex-shrink-0`}>
            {getInitials(candidate.name)}
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white">{candidate.name}</h1>
                <p className="text-slate-400 mt-1">{candidate.appliedFor}</p>
                <div className="flex flex-wrap gap-3 mt-3 text-sm text-slate-500">
                  {candidate.email && <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5" />{candidate.email}</span>}
                  {candidate.phone && <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5" />{candidate.phone}</span>}
                  {candidate.location && <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{candidate.location}</span>}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="btn-secondary text-sm px-4 py-2">
                  <Download className="w-4 h-4" /> Resume
                </button>
                <button className="btn-primary text-sm px-4 py-2">
                  <MessageSquare className="w-4 h-4" /> Contact
                </button>
              </div>
            </div>

            {/* Status + Score */}
            <div className="flex flex-wrap items-center gap-4 mt-4 pt-4 border-t border-white/5">
              <span className={getStatusClass(candidate.status)}>{getStatusLabel(candidate.status)}</span>
              <div className="flex items-center gap-2">
                <div className={getScoreClass(candidate.aiScore)}>{candidate.aiScore}</div>
                <span className="text-sm text-slate-400">AI Score</span>
              </div>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-accent-400" />
                <span className="text-sm font-semibold text-accent-400">{candidate.matchPercentage}%</span>
                <span className="text-sm text-slate-400">match</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-slate-500" />
                <span className="text-sm text-slate-500">{formatDate(candidate.createdAt)}</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="space-y-6">
          {/* Score Breakdown */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card"
          >
            <div className="flex items-center gap-2 mb-5">
              <Award className="w-4 h-4 text-primary-400" />
              <h2 className="text-sm font-semibold text-white">Score Breakdown</h2>
            </div>

            {/* Donut visual */}
            <div className="flex items-center justify-center mb-5">
              <div className="relative w-24 h-24">
                <svg viewBox="0 0 36 36" className="w-24 h-24 -rotate-90">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="3" />
                  <circle
                    cx="18" cy="18" r="15.9" fill="none"
                    stroke="url(#scoreGrad)"
                    strokeWidth="3"
                    strokeDasharray={`${candidate.aiScore} ${100 - candidate.aiScore}`}
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="scoreGrad">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#3b82f6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold gradient-text">{candidate.aiScore}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              {scoreBreakdown.map(item => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-400">{item.label}</span>
                    <span className="text-white font-medium">{item.score}/{item.maxScore}</span>
                  </div>
                  <div className="progress-bar">
                    <motion.div
                      className="progress-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${(item.score / item.maxScore) * 100}%` }}
                      transition={{ duration: 0.8 }}
                      style={{ background: `linear-gradient(90deg, ${item.color.includes('primary') ? '#6366f1,#3b82f6' : item.color.includes('emerald') ? '#22c55e,#14b8a6' : '#f59e0b,#ea580c'})` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Background */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="glass-card"
          >
            <h2 className="text-sm font-semibold text-white mb-4">Background</h2>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Briefcase className="w-4 h-4 text-primary-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Experience</p>
                  <p className="text-sm text-white">{candidate.experience} years</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <GraduationCap className="w-4 h-4 text-accent-400 flex-shrink-0" />
                <div>
                  <p className="text-xs text-slate-500">Education</p>
                  <p className="text-sm text-white">{candidate.education}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right - Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* AI Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card border border-primary-500/15"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <h2 className="text-sm font-semibold text-white">AI Analysis Summary</h2>
                <p className="text-xs text-slate-500">Generated by SmartHire NLP Engine</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5 text-xs text-emerald-400">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                Live
              </div>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed">{candidate.aiSummary}</p>
            
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="badge badge-shortlisted"><Zap className="w-3 h-3" /> Recommended</span>
              <span className="badge bg-accent-500/15 text-accent-400 border border-accent-500/25">
                <Star className="w-3 h-3" /> Top {Math.floor((100 - candidate.aiScore) / 5) + 5}%
              </span>
            </div>
          </motion.div>

          {/* Skill Matching */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card"
          >
            <h2 className="text-sm font-semibold text-white mb-5">Skill Match Analysis</h2>
            <div className="space-y-3">
              {skillMatches.map((item) => (
                <SkillMatchBar key={item.skill} skill={item.skill} match={item.match} />
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-white/5 flex flex-wrap gap-2">
              {candidate.skills.map(skill => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
          </motion.div>

          {/* AI Recommendations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="glass-card"
          >
            <h2 className="text-sm font-semibold text-white mb-4">AI Recommendations</h2>
            <div className="space-y-3">
              {[
                { text: 'Schedule technical interview — strong coding fundamentals', type: 'positive', icon: Check },
                { text: 'Verify AWS certification mentioned in resume', type: 'action', icon: ExternalLink },
                { text: 'Consider for senior-level position based on experience', type: 'positive', icon: Star },
              ].map((rec, i) => (
                <div key={i} className={`flex items-start gap-3 p-3 rounded-xl ${
                  rec.type === 'positive' ? 'bg-emerald-500/5 border border-emerald-500/15' : 'bg-accent-500/5 border border-accent-500/15'
                }`}>
                  <rec.icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${rec.type === 'positive' ? 'text-emerald-400' : 'text-accent-400'}`} />
                  <p className="text-sm text-slate-300">{rec.text}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
