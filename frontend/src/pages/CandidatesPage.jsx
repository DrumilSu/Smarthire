import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Users, Grid, List, Plus } from 'lucide-react'
import CandidateCard from '../components/candidates/CandidateCard'
import CandidateFilters from '../components/candidates/CandidateFilters'
import { MOCK_CANDIDATES } from '../lib/mockData'
import { getInitials, getAvatarGradient, getStatusClass, getStatusLabel, getScoreClass } from '../lib/utils'
import toast from 'react-hot-toast'

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState(MOCK_CANDIDATES)
  const [filters, setFilters] = useState({ search: '', status: 'All', scoreRange: 'All', expRange: 'All' })
  const [viewMode, setViewMode] = useState('grid') // grid | list
  const [sortBy, setSortBy] = useState('score') // score | name | date
  const [page, setPage] = useState(1)
  const PER_PAGE = 6

  const filtered = useMemo(() => {
    let result = [...MOCK_CANDIDATES]

    if (filters.search) {
      const q = filters.search.toLowerCase()
      result = result.filter(c =>
        c.name.toLowerCase().includes(q) ||
        c.skills.some(s => s.toLowerCase().includes(q)) ||
        c.appliedFor?.toLowerCase().includes(q)
      )
    }

    if (filters.status !== 'All') {
      result = result.filter(c => c.status === filters.status)
    }

    if (filters.scoreRange !== 'All') {
      const ranges = { '90+': [90, 100], '80-89': [80, 89], '70-79': [70, 79], 'Below 70': [0, 69] }
      const [min, max] = ranges[filters.scoreRange]
      result = result.filter(c => c.aiScore >= min && c.aiScore <= max)
    }

    if (filters.expRange !== 'All') {
      const ranges = { '0-2 years': [0, 2], '3-5 years': [3, 5], '6-10 years': [6, 10], '10+ years': [10, 99] }
      const [min, max] = ranges[filters.expRange]
      result = result.filter(c => c.experience >= min && c.experience <= max)
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === 'score') return b.aiScore - a.aiScore
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'date') return new Date(b.createdAt) - new Date(a.createdAt)
      return 0
    })

    return result
  }, [filters, sortBy])

  const paginated = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const totalPages = Math.ceil(filtered.length / PER_PAGE)

  const handleStatusChange = (id, status) => {
    setCandidates(prev => prev.map(c => c._id === id ? { ...c, status } : c))
    toast.success(`Candidate status updated to "${status}"`)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-primary-400" />
            Candidates
          </h1>
          <p className="text-slate-400 text-sm mt-1">{filtered.length} candidates found</p>
        </div>
        <div className="flex items-center gap-3">
          {/* Sort */}
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="text-sm bg-dark-900 border border-white/10 text-slate-300 rounded-xl px-3 py-2 focus:outline-none focus:border-primary-500/40"
          >
            <option value="score">Sort: AI Score</option>
            <option value="name">Sort: Name</option>
            <option value="date">Sort: Date</option>
          </select>

          {/* View Toggle */}
          <div className="flex glass rounded-xl p-1 border border-white/8">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-primary-600/30 text-primary-300' : 'text-slate-500 hover:text-white'}`}
            >
              <Grid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-2 rounded-lg transition-all ${viewMode === 'list' ? 'bg-primary-600/30 text-primary-300' : 'text-slate-500 hover:text-white'}`}
            >
              <List className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <CandidateFilters onFilter={setFilters} totalCount={filtered.length} />

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="glass-card text-center py-16">
          <Users className="w-12 h-12 text-slate-600 mx-auto mb-4" />
          <p className="text-slate-400 font-medium">No candidates found</p>
          <p className="text-slate-600 text-sm mt-1">Try adjusting your filters</p>
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {paginated.map((candidate, i) => (
            <CandidateCard
              key={candidate._id}
              candidate={candidate}
              index={i}
              onStatusChange={handleStatusChange}
            />
          ))}
        </div>
      ) : (
        /* List View */
        <div className="glass-card overflow-hidden p-0">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-xs text-slate-500 font-medium px-6 py-4">Candidate</th>
                <th className="text-left text-xs text-slate-500 font-medium px-4 py-4 hidden md:table-cell">Role</th>
                <th className="text-left text-xs text-slate-500 font-medium px-4 py-4 hidden lg:table-cell">Skills</th>
                <th className="text-left text-xs text-slate-500 font-medium px-4 py-4">Status</th>
                <th className="text-left text-xs text-slate-500 font-medium px-4 py-4">AI Score</th>
                <th className="text-left text-xs text-slate-500 font-medium px-4 py-4 hidden md:table-cell">Experience</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((candidate, i) => (
                <motion.tr
                  key={candidate._id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                  className="border-b border-white/3 hover:bg-white/2 transition-all cursor-pointer group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${getAvatarGradient(candidate.name)} flex items-center justify-center text-white text-sm font-bold`}>
                        {getInitials(candidate.name)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-white group-hover:text-primary-300 transition-colors">{candidate.name}</p>
                        <p className="text-xs text-slate-500">{candidate.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <p className="text-sm text-slate-300">{candidate.appliedFor}</p>
                  </td>
                  <td className="px-4 py-4 hidden lg:table-cell">
                    <div className="flex gap-1 flex-wrap">
                      {candidate.skills?.slice(0, 2).map(s => (
                        <span key={s} className="skill-tag text-xs">{s}</span>
                      ))}
                      {candidate.skills?.length > 2 && <span className="text-xs text-slate-600">+{candidate.skills.length - 2}</span>}
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={getStatusClass(candidate.status)}>{getStatusLabel(candidate.status)}</span>
                  </td>
                  <td className="px-4 py-4">
                    <div className={getScoreClass(candidate.aiScore)}>{candidate.aiScore}</div>
                  </td>
                  <td className="px-4 py-4 hidden md:table-cell">
                    <span className="text-sm text-slate-400">{candidate.experience} years</span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Showing {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} of {filtered.length}
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 glass rounded-xl text-sm text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all border border-white/8"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
              <button
                key={p}
                onClick={() => setPage(p)}
                className={`w-9 h-9 rounded-xl text-sm font-medium transition-all ${
                  p === page
                    ? 'bg-primary-600 text-white shadow-glow-sm'
                    : 'glass text-slate-400 hover:text-white border border-white/8'
                }`}
              >
                {p}
              </button>
            ))}
            <button
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="px-4 py-2 glass rounded-xl text-sm text-slate-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all border border-white/8"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
