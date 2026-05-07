import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Users, Upload, TrendingUp, Award, Bot, Clock,
  ArrowUpRight, Activity, Briefcase, Zap, ChevronRight,
  BarChart3, Star, FileText
} from 'lucide-react'
import { HiringTrendChart, PipelineChart } from '../components/charts/Charts'
import { MOCK_ANALYTICS, MOCK_CANDIDATES } from '../lib/mockData'
import { getStatusClass, getStatusLabel, getInitials, getAvatarGradient, formatTimeAgo, getScoreClass } from '../lib/utils'
import { useAuth } from '../context/AuthContext'

function StatCard({ icon: Icon, label, value, change, color, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="glass-card group hover:border-white/12 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
        {change && (
          <div className="flex items-center gap-1 text-xs text-emerald-400 font-medium">
            <ArrowUpRight className="w-3 h-3" />
            {change}
          </div>
        )}
      </div>
      <div className="text-3xl font-bold text-white mb-1">{value}</div>
      <p className="text-slate-400 text-sm">{label}</p>
    </motion.div>
  )
}

export default function DashboardPage() {
  const { user } = useAuth()
  const data = MOCK_ANALYTICS
  const candidates = MOCK_CANDIDATES

  const statCards = [
    { icon: Users, label: 'Total Candidates', value: data.totalCandidates.toLocaleString(), change: '+12% this month', color: 'bg-gradient-to-br from-accent-500 to-blue-600' },
    { icon: Award, label: 'Shortlisted', value: data.shortlisted, change: '+8% this month', color: 'bg-gradient-to-br from-primary-500 to-violet-600' },
    { icon: TrendingUp, label: 'Avg AI Score', value: data.avgScore, change: '+2.1 pts', color: 'bg-gradient-to-br from-emerald-500 to-teal-600' },
    { icon: Briefcase, label: 'Hired This Month', value: data.hired, change: '+5 this month', color: 'bg-gradient-to-br from-amber-500 to-orange-600' },
  ]

  const activityIcons = {
    upload: <Upload className="w-3.5 h-3.5 text-accent-400" />,
    ai: <Bot className="w-3.5 h-3.5 text-primary-400" />,
    status: <Activity className="w-3.5 h-3.5 text-emerald-400" />,
    job: <Briefcase className="w-3.5 h-3.5 text-amber-400" />,
    hired: <Star className="w-3.5 h-3.5 text-yellow-400" />,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Good morning, {user?.name?.split(' ')[0] || 'Recruiter'} 👋
          </h1>
          <p className="text-slate-400 text-sm mt-1">Here's your hiring overview for today</p>
        </div>
        <div className="flex gap-3">
          <Link to="/dashboard/upload" className="btn-secondary text-sm px-4 py-2">
            <Upload className="w-4 h-4" /> Upload
          </Link>
          <Link to="/dashboard/candidates" className="btn-primary text-sm px-4 py-2">
            View All <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* AI Alert Banner */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass rounded-2xl p-4 border border-primary-500/20 bg-primary-500/5 flex items-center gap-4"
      >
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center flex-shrink-0">
          <Bot className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-white text-sm font-medium">AI Engine Processing</p>
          <p className="text-slate-400 text-xs">3 new resumes are being analyzed. Results ready in ~30 seconds.</p>
        </div>
        <div className="progress-bar w-32">
          <motion.div
            className="progress-fill"
            initial={{ width: '30%' }}
            animate={{ width: '70%' }}
            transition={{ duration: 8, ease: 'linear' }}
          />
        </div>
        <span className="text-primary-400 text-sm font-mono">70%</span>
      </motion.div>

      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, i) => (
          <StatCard key={card.label} {...card} delay={i * 0.08} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Hiring Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2 glass-card"
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-base font-semibold text-white">Hiring Analytics</h2>
              <p className="text-xs text-slate-500 mt-0.5">Applications, shortlisted, and hires over time</p>
            </div>
            <select className="text-xs bg-dark-800 border border-white/8 text-slate-400 rounded-lg px-3 py-1.5 focus:outline-none focus:border-primary-500/40">
              <option>Last 7 months</option>
              <option>Last 3 months</option>
              <option>Last year</option>
            </select>
          </div>
          <HiringTrendChart data={data.hiringTrend} />
        </motion.div>

        {/* Pipeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass-card"
        >
          <h2 className="text-base font-semibold text-white mb-1">Pipeline Stages</h2>
          <p className="text-xs text-slate-500 mb-4">Candidate distribution</p>
          <PipelineChart data={data.pipelineStages} />

          {/* Legend */}
          <div className="mt-4 space-y-2">
            {data.pipelineStages.map(stage => (
              <div key={stage.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stage.color }} />
                  <span className="text-slate-400">{stage.name}</span>
                </div>
                <span className="text-white font-medium">{stage.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Candidates + Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Top Candidates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 glass-card"
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base font-semibold text-white">Top Candidates</h2>
            <Link to="/dashboard/candidates" className="text-xs text-primary-400 hover:text-primary-300 transition-colors flex items-center gap-1">
              View all <ChevronRight className="w-3 h-3" />
            </Link>
          </div>

          <div className="space-y-3">
            {candidates.slice(0, 5).map((candidate, i) => (
              <motion.div
                key={candidate._id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.45 + i * 0.06 }}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/3 transition-all duration-200 group cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${getAvatarGradient(candidate.name)} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                  {getInitials(candidate.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate group-hover:text-primary-300 transition-colors">
                    {candidate.name}
                  </p>
                  <p className="text-xs text-slate-500 truncate">{candidate.appliedFor}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className={getStatusClass(candidate.status)}>{getStatusLabel(candidate.status)}</span>
                  <div className={getScoreClass(candidate.aiScore)}>
                    {candidate.aiScore}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="glass-card"
        >
          <h2 className="text-base font-semibold text-white mb-5">Recent Activity</h2>
          <div className="space-y-4">
            {data.recentActivity.map((activity, i) => (
              <div key={activity.id} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg glass flex items-center justify-center flex-shrink-0 border border-white/5">
                  {activityIcons[activity.type]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-slate-300 leading-relaxed">{activity.action}</p>
                  {activity.candidate && <p className="text-xs text-slate-600 mt-0.5 truncate">{activity.candidate} · {activity.role}</p>}
                  {!activity.candidate && <p className="text-xs text-slate-600 mt-0.5">{activity.role}</p>}
                </div>
                <p className="text-xs text-slate-600 flex-shrink-0 whitespace-nowrap">{activity.time}</p>
              </div>
            ))}
          </div>

          {/* Quick Stats */}
          <div className="mt-6 pt-6 border-t border-white/5">
            <p className="text-xs text-slate-500 font-medium mb-3">AI Performance</p>
            <div className="space-y-3">
              {[
                { label: 'Screening time saved', value: '60%', color: 'from-primary-600 to-accent-600' },
                { label: 'Match precision', value: '35% ↑', color: 'from-emerald-600 to-teal-600' },
                { label: 'Recruiter efficiency', value: '50% ↑', color: 'from-amber-600 to-orange-600' },
              ].map(item => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-slate-400">{item.label}</span>
                    <span className={`font-semibold bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { icon: Upload, label: 'Upload Resumes', desc: 'Add new candidates', to: '/dashboard/upload', color: 'from-accent-500 to-blue-600' },
          { icon: FileText, label: 'Create Job', desc: 'Post a new position', to: '/dashboard/jobs', color: 'from-primary-500 to-violet-600' },
          { icon: BarChart3, label: 'Analytics', desc: 'View full reports', to: '/dashboard/analytics', color: 'from-emerald-500 to-teal-600' },
          { icon: Zap, label: 'AI Settings', desc: 'Configure scoring', to: '/dashboard/settings', color: 'from-amber-500 to-orange-600' },
        ].map((action, i) => (
          <Link
            key={action.label}
            to={action.to}
            className="glass-card glass-hover group"
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center mb-3 group-hover:shadow-glow-sm transition-all`}>
              <action.icon className="w-5 h-5 text-white" />
            </div>
            <p className="text-sm font-semibold text-white group-hover:text-primary-300 transition-colors">{action.label}</p>
            <p className="text-xs text-slate-500 mt-0.5">{action.desc}</p>
          </Link>
        ))}
      </motion.div>
    </div>
  )
}
