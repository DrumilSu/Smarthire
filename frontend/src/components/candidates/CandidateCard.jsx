import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { 
  MapPin, Briefcase, GraduationCap, ChevronRight, 
  Star, TrendingUp, Bot, MoreVertical, Mail, Phone
} from 'lucide-react'
import { getScoreClass, getStatusClass, getStatusLabel, getInitials, getAvatarGradient, formatDate } from '../../lib/utils'

export default function CandidateCard({ candidate, index = 0, onStatusChange }) {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const scoreClass = getScoreClass(candidate.aiScore)
  const statusClass = getStatusClass(candidate.status)

  const statusOptions = ['screening', 'shortlisted', 'interview', 'hired', 'rejected']

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="glass-card group cursor-pointer hover:border-primary-500/20 hover:shadow-glow-sm transition-all duration-300 relative"
      onClick={() => navigate(`/dashboard/candidates/${candidate._id}`)}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${getAvatarGradient(candidate.name)} flex items-center justify-center text-white font-bold text-base flex-shrink-0`}>
            {getInitials(candidate.name)}
          </div>
          <div>
            <h3 className="font-semibold text-white text-base group-hover:text-primary-300 transition-colors">{candidate.name}</h3>
            <p className="text-sm text-slate-400">{candidate.appliedFor}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className={statusClass}>{getStatusLabel(candidate.status)}</span>
          <div className="relative">
            <button
              onClick={(e) => { e.stopPropagation(); setMenuOpen(o => !o) }}
              className="p-1.5 text-slate-500 hover:text-white hover:bg-white/10 rounded-lg transition-all"
            >
              <MoreVertical className="w-4 h-4" />
            </button>
            {menuOpen && (
              <div
                className="absolute right-0 top-8 w-44 glass rounded-xl border border-white/8 shadow-card z-10 py-1"
                onClick={e => e.stopPropagation()}
              >
                {statusOptions.map(s => (
                  <button
                    key={s}
                    onClick={() => { onStatusChange?.(candidate._id, s); setMenuOpen(false) }}
                    className="w-full text-left px-4 py-2 text-sm text-slate-300 hover:text-white hover:bg-white/5 capitalize transition-all"
                  >
                    Mark as {s}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Info Row */}
      <div className="flex flex-wrap gap-3 mb-4 text-xs text-slate-500">
        {candidate.location && (
          <span className="flex items-center gap-1">
            <MapPin className="w-3 h-3" /> {candidate.location}
          </span>
        )}
        <span className="flex items-center gap-1">
          <Briefcase className="w-3 h-3" /> {candidate.experience}y exp
        </span>
        <span className="flex items-center gap-1">
          <GraduationCap className="w-3 h-3" /> {candidate.education?.split(',')[0]}
        </span>
      </div>

      {/* Skills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {candidate.skills?.slice(0, 4).map(skill => (
          <span key={skill} className="skill-tag">{skill}</span>
        ))}
        {candidate.skills?.length > 4 && (
          <span className="inline-flex items-center px-2.5 py-1 bg-white/5 text-slate-500 text-xs rounded-lg">
            +{candidate.skills.length - 4}
          </span>
        )}
      </div>

      {/* AI Score + Match */}
      <div className="flex items-center justify-between pt-3 border-t border-white/5">
        <div className="flex items-center gap-3">
          {/* AI Score */}
          <div className="flex items-center gap-2">
            <div className={scoreClass}>
              {candidate.aiScore}
            </div>
            <div>
              <p className="text-xs text-slate-500">AI Score</p>
            </div>
          </div>

          {/* Match % */}
          <div className="px-3 border-l border-white/5">
            <div className="flex items-center gap-1">
              <TrendingUp className="w-3 h-3 text-accent-400" />
              <span className="text-sm font-semibold text-accent-400">{candidate.matchPercentage}%</span>
            </div>
            <p className="text-xs text-slate-500">Match</p>
          </div>
        </div>

        <div className="flex items-center gap-1 text-slate-600 text-xs">
          <Bot className="w-3 h-3 text-primary-400" />
          <span className="text-primary-400">AI Analyzed</span>
        </div>
      </div>

      {/* AI Summary snippet */}
      {candidate.aiSummary && (
        <div className="mt-3 p-3 bg-primary-500/5 border border-primary-500/10 rounded-xl">
          <p className="text-xs text-slate-400 line-clamp-2">{candidate.aiSummary}</p>
        </div>
      )}

      {/* View details arrow */}
      <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronRight className="w-4 h-4 text-primary-400" />
      </div>
    </motion.div>
  )
}
