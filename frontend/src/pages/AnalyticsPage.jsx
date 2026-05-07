import { motion } from 'framer-motion'
import { BarChart3, TrendingUp, Users, Award, Zap, ArrowUpRight, Target } from 'lucide-react'
import { HiringTrendChart, PipelineChart, SkillsBarChart, ScoreDistributionChart } from '../components/charts/Charts'
import { MOCK_ANALYTICS } from '../lib/mockData'

const scoreDistribution = [
  { range: '50-60', count: 45 },
  { range: '60-70', count: 112 },
  { range: '70-80', count: 287 },
  { range: '80-90', count: 198 },
  { range: '90-100', count: 64 },
]

export default function AnalyticsPage() {
  const data = MOCK_ANALYTICS

  const kpiCards = [
    {
      icon: TrendingUp, label: 'Screening Time Reduced', value: '60%',
      sub: 'vs manual screening', color: 'from-primary-500 to-accent-500',
      insight: 'Save ~4h per recruiter daily'
    },
    {
      icon: Target, label: 'Skill Match Precision', value: '+35%',
      sub: 'improvement over keyword', color: 'from-emerald-500 to-teal-600',
      insight: 'Semantic NLP matching'
    },
    {
      icon: Users, label: 'Recruiter Efficiency', value: '50%',
      sub: 'less filtering work', color: 'from-violet-500 to-purple-600',
      insight: 'Automated pre-screening'
    },
    {
      icon: Zap, label: 'API Throughput', value: '200+',
      sub: 'requests/minute', color: 'from-amber-500 to-orange-600',
      insight: 'Scalable infrastructure'
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <BarChart3 className="w-6 h-6 text-primary-400" />
          Analytics Dashboard
        </h1>
        <p className="text-slate-400 text-sm mt-1">AI platform performance and hiring insights</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiCards.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card group"
          >
            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${kpi.color} flex items-center justify-center mb-4 shadow-glow-sm`}>
              <kpi.icon className="w-5 h-5 text-white" />
            </div>
            <div className={`text-3xl font-bold bg-gradient-to-r ${kpi.color} bg-clip-text text-transparent mb-1`}>
              {kpi.value}
            </div>
            <p className="text-white text-sm font-medium">{kpi.label}</p>
            <p className="text-slate-500 text-xs mt-0.5">{kpi.sub}</p>
            <div className="mt-3 flex items-center gap-1.5 text-xs text-emerald-400">
              <ArrowUpRight className="w-3 h-3" />
              {kpi.insight}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-2 glass-card"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base font-semibold text-white">Hiring Trend Over Time</h2>
              <p className="text-xs text-slate-500">Applications, shortlisted candidates, and hires</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
              <ArrowUpRight className="w-3 h-3" />
              +23% this quarter
            </div>
          </div>
          <HiringTrendChart data={data.hiringTrend} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="glass-card"
        >
          <h2 className="text-base font-semibold text-white mb-1">Candidate Pipeline</h2>
          <p className="text-xs text-slate-500 mb-4">Current stage distribution</p>
          <PipelineChart data={data.pipelineStages} />
          <div className="mt-4 space-y-2">
            {data.pipelineStages.map(s => (
              <div key={s.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: s.color }} />
                  <span className="text-slate-400">{s.name}</span>
                </div>
                <span className="text-white font-medium">{s.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card"
        >
          <h2 className="text-base font-semibold text-white mb-1">Top Skills in Demand</h2>
          <p className="text-xs text-slate-500 mb-4">Most common skills across candidates</p>
          <SkillsBarChart data={data.topSkills} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="glass-card"
        >
          <h2 className="text-base font-semibold text-white mb-1">AI Score Distribution</h2>
          <p className="text-xs text-slate-500 mb-4">How candidates score across ranges</p>
          <ScoreDistributionChart data={scoreDistribution} />
        </motion.div>
      </div>

      {/* Platform Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-card"
      >
        <h2 className="text-base font-semibold text-white mb-5">Platform Performance Summary</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { label: 'Total Resumes Processed', value: '1,284', desc: 'Since platform launch', icon: Users, color: 'text-accent-400' },
            { label: 'Average Processing Time', value: '8.3s', desc: 'Per resume AI analysis', icon: Zap, color: 'text-primary-400' },
            { label: 'Successful Hires', value: '43', desc: 'Via SmartHire this quarter', icon: Award, color: 'text-emerald-400' },
          ].map(stat => (
            <div key={stat.label} className="flex items-start gap-4 p-4 glass rounded-xl">
              <div className={`w-10 h-10 rounded-xl glass flex items-center justify-center flex-shrink-0 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <div>
                <div className={`text-2xl font-bold ${stat.color} mb-0.5`}>{stat.value}</div>
                <p className="text-sm text-white font-medium">{stat.label}</p>
                <p className="text-xs text-slate-500 mt-0.5">{stat.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
