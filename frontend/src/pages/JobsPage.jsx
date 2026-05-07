import { useState } from 'react'
import { motion } from 'framer-motion'
import { Briefcase, Plus, X, Users, MapPin, Check, Zap, Trash2 } from 'lucide-react'
import { MOCK_JOBS } from '../lib/mockData'
import toast from 'react-hot-toast'

const COMMON_SKILLS = ['React', 'Node.js', 'Python', 'TypeScript', 'AWS', 'Docker', 'Kubernetes',
  'GraphQL', 'PostgreSQL', 'MongoDB', 'Java', 'Go', 'Machine Learning', 'TensorFlow', 'Figma']

export default function JobsPage() {
  const [jobs, setJobs] = useState(MOCK_JOBS)
  const [showCreate, setShowCreate] = useState(false)
  const [form, setForm] = useState({ title: '', department: '', location: '', description: '', skills: [] })
  const [skillInput, setSkillInput] = useState('')

  const addSkill = (skill) => {
    if (!form.skills.includes(skill)) {
      setForm(f => ({ ...f, skills: [...f.skills, skill] }))
    }
    setSkillInput('')
  }

  const removeSkill = (skill) => setForm(f => ({ ...f, skills: f.skills.filter(s => s !== skill) }))

  const handleCreate = (e) => {
    e.preventDefault()
    if (!form.title) return
    const newJob = {
      _id: Date.now().toString(),
      ...form,
      applicants: 0,
      status: 'active',
      requiredSkills: form.skills,
    }
    setJobs(prev => [newJob, ...prev])
    setForm({ title: '', department: '', location: '', description: '', skills: [] })
    setShowCreate(false)
    toast.success('Job posting created successfully!')
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Briefcase className="w-6 h-6 text-primary-400" />
            Job Postings
          </h1>
          <p className="text-slate-400 text-sm mt-1">{jobs.filter(j => j.status === 'active').length} active positions</p>
        </div>
        <button
          id="create-job-btn"
          onClick={() => setShowCreate(o => !o)}
          className="btn-primary text-sm px-4 py-2"
        >
          <Plus className="w-4 h-4" /> Create Job
        </button>
      </div>

      {/* Create Form */}
      {showCreate && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card border border-primary-500/20"
        >
          <h2 className="text-base font-semibold text-white mb-5">New Job Posting</h2>
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="text-xs text-slate-400 font-medium mb-1.5 block">Job Title *</label>
                <input
                  value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))}
                  placeholder="e.g. Senior Frontend Engineer"
                  className="input-dark text-sm"
                  required
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 font-medium mb-1.5 block">Department</label>
                <input
                  value={form.department}
                  onChange={e => setForm(f => ({ ...f, department: e.target.value }))}
                  placeholder="e.g. Engineering"
                  className="input-dark text-sm"
                />
              </div>
              <div>
                <label className="text-xs text-slate-400 font-medium mb-1.5 block">Location</label>
                <input
                  value={form.location}
                  onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                  placeholder="Remote / San Francisco"
                  className="input-dark text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-400 font-medium mb-1.5 block">Job Description</label>
              <textarea
                value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                placeholder="Describe the role, responsibilities, and ideal candidate..."
                rows={3}
                className="input-dark text-sm resize-none"
              />
            </div>

            {/* Skills */}
            <div>
              <label className="text-xs text-slate-400 font-medium mb-2 block">Required Skills</label>
              <div className="flex gap-2 mb-3">
                <input
                  value={skillInput}
                  onChange={e => setSkillInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); skillInput && addSkill(skillInput) } }}
                  placeholder="Type a skill and press Enter..."
                  className="input-dark text-sm flex-1"
                />
                <button type="button" onClick={() => skillInput && addSkill(skillInput)} className="btn-secondary text-sm px-4 py-2">
                  Add
                </button>
              </div>
              {/* Quick add common skills */}
              <div className="flex flex-wrap gap-1.5 mb-3">
                {COMMON_SKILLS.filter(s => !form.skills.includes(s)).slice(0, 8).map(skill => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => addSkill(skill)}
                    className="px-2.5 py-1 glass border border-white/8 text-xs text-slate-400 hover:text-white hover:border-primary-500/30 rounded-lg transition-all"
                  >
                    + {skill}
                  </button>
                ))}
              </div>
              {form.skills.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {form.skills.map(s => (
                    <span key={s} className="inline-flex items-center gap-1.5 skill-tag pr-1">
                      {s}
                      <button type="button" onClick={() => removeSkill(s)} className="hover:text-red-400 transition-colors">
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button type="submit" className="btn-primary text-sm px-6 py-2.5">
                <Check className="w-4 h-4" /> Create Job Posting
              </button>
              <button type="button" onClick={() => setShowCreate(false)} className="btn-ghost text-sm">
                Cancel
              </button>
            </div>
          </form>
        </motion.div>
      )}

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {jobs.map((job, i) => (
          <motion.div
            key={job._id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="glass-card glass-hover group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div className="flex items-center gap-2">
                <span className={`badge ${job.status === 'active' ? 'badge-shortlisted' : 'badge-rejected'}`}>
                  {job.status}
                </span>
                <button
                  onClick={() => { setJobs(prev => prev.filter(j => j._id !== job._id)); toast.success('Job deleted') }}
                  className="p-1.5 text-slate-600 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <h3 className="text-base font-semibold text-white mb-1 group-hover:text-primary-300 transition-colors">{job.title}</h3>
            <div className="flex flex-wrap gap-2 text-xs text-slate-500 mb-4">
              {job.department && <span className="flex items-center gap-1"><Zap className="w-3 h-3" />{job.department}</span>}
              {job.location && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{job.location}</span>}
              <span className="flex items-center gap-1"><Users className="w-3 h-3" />{job.applicants} applicants</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {job.requiredSkills?.map(skill => (
                <span key={skill} className="skill-tag">{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
