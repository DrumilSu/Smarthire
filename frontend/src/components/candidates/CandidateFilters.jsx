import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Filter, X, ChevronDown, SlidersHorizontal } from 'lucide-react'

const STATUS_OPTIONS = ['All', 'screening', 'shortlisted', 'interview', 'hired', 'rejected']
const SCORE_RANGES = ['All', '90+', '80-89', '70-79', 'Below 70']
const EXP_RANGES = ['All', '0-2 years', '3-5 years', '6-10 years', '10+ years']

export default function CandidateFilters({ onFilter, totalCount }) {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('All')
  const [scoreRange, setScoreRange] = useState('All')
  const [expRange, setExpRange] = useState('All')
  const [showFilters, setShowFilters] = useState(false)

  const activeFilters = [status, scoreRange, expRange].filter(f => f !== 'All').length

  const handleChange = (type, value) => {
    const updates = { search, status, scoreRange, expRange }
    updates[type] = value
    if (type === 'status') setStatus(value)
    if (type === 'scoreRange') setScoreRange(value)
    if (type === 'expRange') setExpRange(value)
    onFilter?.(updates)
  }

  const handleSearch = (e) => {
    setSearch(e.target.value)
    onFilter?.({ search: e.target.value, status, scoreRange, expRange })
  }

  const clearFilters = () => {
    setSearch(''); setStatus('All'); setScoreRange('All'); setExpRange('All')
    onFilter?.({ search: '', status: 'All', scoreRange: 'All', expRange: 'All' })
  }

  return (
    <div className="space-y-4">
      {/* Search + Filter Toggle */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Search by name, skill, role..."
            className="input-dark pl-10 text-sm"
          />
          {search && (
            <button onClick={() => handleSearch({ target: { value: '' } })} className="absolute right-3 top-1/2 -translate-y-1/2">
              <X className="w-4 h-4 text-slate-500 hover:text-white transition-colors" />
            </button>
          )}
        </div>
        <button
          onClick={() => setShowFilters(o => !o)}
          className={`flex items-center gap-2 px-4 py-2.5 glass rounded-xl border transition-all duration-200 text-sm font-medium ${
            showFilters || activeFilters > 0 ? 'border-primary-500/40 text-primary-300' : 'border-white/10 text-slate-400 hover:text-white'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          Filters
          {activeFilters > 0 && (
            <span className="w-5 h-5 flex items-center justify-center bg-primary-600 text-white text-xs rounded-full">
              {activeFilters}
            </span>
          )}
        </button>
      </div>

      {/* Filter Panels */}
      {showFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="glass rounded-2xl p-4 border border-white/8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Status */}
            <div>
              <label className="text-xs text-slate-500 font-medium mb-2 block">Status</label>
              <div className="flex flex-wrap gap-1.5">
                {STATUS_OPTIONS.map(s => (
                  <button
                    key={s}
                    onClick={() => handleChange('status', s)}
                    className={`px-3 py-1 text-xs rounded-lg capitalize transition-all ${
                      status === s
                        ? 'bg-primary-600/30 border border-primary-500/50 text-primary-300'
                        : 'glass border-white/8 text-slate-400 hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Score */}
            <div>
              <label className="text-xs text-slate-500 font-medium mb-2 block">AI Score</label>
              <div className="flex flex-wrap gap-1.5">
                {SCORE_RANGES.map(r => (
                  <button
                    key={r}
                    onClick={() => handleChange('scoreRange', r)}
                    className={`px-3 py-1 text-xs rounded-lg transition-all ${
                      scoreRange === r
                        ? 'bg-accent-600/30 border border-accent-500/50 text-accent-300'
                        : 'glass border-white/8 text-slate-400 hover:text-white'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            {/* Experience */}
            <div>
              <label className="text-xs text-slate-500 font-medium mb-2 block">Experience</label>
              <div className="flex flex-wrap gap-1.5">
                {EXP_RANGES.map(r => (
                  <button
                    key={r}
                    onClick={() => handleChange('expRange', r)}
                    className={`px-3 py-1 text-xs rounded-lg transition-all ${
                      expRange === r
                        ? 'bg-emerald-600/30 border border-emerald-500/50 text-emerald-300'
                        : 'glass border-white/8 text-slate-400 hover:text-white'
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {activeFilters > 0 && (
            <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between">
              <p className="text-xs text-slate-500">
                Showing filtered results ({totalCount} candidates)
              </p>
              <button onClick={clearFilters} className="text-xs text-red-400 hover:text-red-300 transition-colors">
                Clear all filters
              </button>
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}
