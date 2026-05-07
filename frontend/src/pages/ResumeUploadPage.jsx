import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Upload, FileText, X, Check, Bot, AlertCircle,
  Loader2, CloudUpload, ArrowRight, Sparkles, Briefcase
} from 'lucide-react'
import { MOCK_JOBS } from '../lib/mockData'
import toast from 'react-hot-toast'

function FileItem({ file, status, progress, score, onRemove }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className="flex items-center gap-4 p-4 glass rounded-xl border border-white/5"
    >
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
        status === 'done' ? 'bg-emerald-500/20' :
        status === 'error' ? 'bg-red-500/20' :
        status === 'processing' ? 'bg-primary-500/20' :
        'bg-slate-800'
      }`}>
        {status === 'done' ? <Check className="w-5 h-5 text-emerald-400" /> :
         status === 'error' ? <AlertCircle className="w-5 h-5 text-red-400" /> :
         status === 'processing' ? <Loader2 className="w-5 h-5 text-primary-400 animate-spin" /> :
         <FileText className="w-5 h-5 text-slate-400" />}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-white truncate">{file.name}</p>
        <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(0)} KB · {file.type?.includes('pdf') ? 'PDF' : 'Document'}</p>
        {status === 'processing' && (
          <div className="mt-2 progress-bar">
            <motion.div
              className="progress-fill"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}
      </div>

      {status === 'done' && score && (
        <div className="flex flex-col items-center">
          <span className="text-lg font-bold gradient-text">{score}</span>
          <span className="text-xs text-slate-500">AI Score</span>
        </div>
      )}

      {status !== 'processing' && (
        <button onClick={() => onRemove(file)} className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all">
          <X className="w-4 h-4" />
        </button>
      )}
    </motion.div>
  )
}

export default function ResumeUploadPage() {
  const [files, setFiles] = useState([])
  const [selectedJob, setSelectedJob] = useState(MOCK_JOBS[0]?._id || '')
  const [isProcessing, setIsProcessing] = useState(false)

  const onDrop = useCallback((accepted, rejected) => {
    const newFiles = accepted.map(f => ({
      file: f,
      id: Math.random().toString(36).slice(2),
      status: 'pending',
      progress: 0,
      score: null,
    }))
    setFiles(prev => [...prev, ...newFiles])
    if (rejected.length > 0) {
      toast.error(`${rejected.length} file(s) rejected. Only PDF, DOC, DOCX allowed.`)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'application/msword': ['.doc'],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
      'text/plain': ['.txt'],
    },
    maxSize: 10 * 1024 * 1024, // 10MB
  })

  const removeFile = (file) => {
    setFiles(prev => prev.filter(f => f.file !== file))
  }

  const processAll = async () => {
    if (files.length === 0) return
    setIsProcessing(true)

    for (let i = 0; i < files.length; i++) {
      const fileItem = files[i]
      if (fileItem.status === 'done') continue

      // Simulate processing
      setFiles(prev => prev.map((f, idx) =>
        idx === i ? { ...f, status: 'processing', progress: 0 } : f
      ))

      // Simulate progress
      for (let p = 0; p <= 100; p += 20) {
        await new Promise(r => setTimeout(r, 200))
        setFiles(prev => prev.map((f, idx) =>
          idx === i ? { ...f, progress: p } : f
        ))
      }

      // Simulate AI score
      const score = Math.floor(65 + Math.random() * 30)
      setFiles(prev => prev.map((f, idx) =>
        idx === i ? { ...f, status: 'done', progress: 100, score } : f
      ))
    }

    setIsProcessing(false)
    toast.success(`${files.length} resume(s) processed successfully!`)
  }

  const pendingCount = files.filter(f => f.status === 'pending').length
  const doneCount = files.filter(f => f.status === 'done').length

  return (
    <div className="max-w-3xl space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <CloudUpload className="w-6 h-6 text-primary-400" />
          Upload Resumes
        </h1>
        <p className="text-slate-400 text-sm mt-1">Upload PDF or Word resumes for AI-powered analysis</p>
      </div>

      {/* Job Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card"
      >
        <label className="text-sm font-medium text-white mb-3 flex items-center gap-2">
          <Briefcase className="w-4 h-4 text-primary-400" />
          Select Job Position for Matching
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {MOCK_JOBS.map(job => (
            <button
              key={job._id}
              onClick={() => setSelectedJob(job._id)}
              className={`flex items-start gap-3 p-3 rounded-xl border transition-all duration-200 text-left ${
                selectedJob === job._id
                  ? 'border-primary-500/50 bg-primary-500/10 shadow-glow-sm'
                  : 'border-white/8 glass hover:border-white/15'
              }`}
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                selectedJob === job._id ? 'bg-primary-600' : 'bg-dark-800'
              }`}>
                <Briefcase className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-white truncate">{job.title}</p>
                <p className="text-xs text-slate-500">{job.department} · {job.location}</p>
              </div>
              {selectedJob === job._id && <Check className="w-4 h-4 text-primary-400 ml-auto flex-shrink-0 mt-0.5" />}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Dropzone */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <div
          {...getRootProps()}
          className={`drop-zone cursor-pointer transition-all duration-300 ${isDragActive ? 'drag-active' : 'hover:border-primary-500/30 hover:bg-primary-500/3'}`}
        >
          <input {...getInputProps()} />
          <motion.div
            animate={isDragActive ? { scale: 1.05 } : { scale: 1 }}
            className="flex flex-col items-center gap-4"
          >
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-300 ${
              isDragActive ? 'bg-primary-500/30 shadow-glow' : 'bg-primary-500/10'
            }`}>
              <Upload className={`w-8 h-8 transition-colors ${isDragActive ? 'text-primary-300' : 'text-primary-500'}`} />
            </div>
            <div>
              <p className="text-white font-semibold text-lg">
                {isDragActive ? 'Drop files here' : 'Drag & drop resumes here'}
              </p>
              <p className="text-slate-400 text-sm mt-1">
                or <span className="text-primary-400 font-medium">browse files</span>
              </p>
            </div>
            <div className="flex flex-wrap gap-2 justify-center">
              {['PDF', 'DOC', 'DOCX', 'TXT'].map(ext => (
                <span key={ext} className="glass px-3 py-1 rounded-lg border border-white/8 text-xs text-slate-500 font-mono">.{ext.toLowerCase()}</span>
              ))}
            </div>
            <p className="text-xs text-slate-600">Maximum file size: 10MB per file. Bulk upload supported.</p>
          </motion.div>
        </div>
      </motion.div>

      {/* File List */}
      <AnimatePresence>
        {files.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="glass-card space-y-3"
          >
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-sm font-semibold text-white">
                {files.length} file{files.length !== 1 ? 's' : ''} selected
                {doneCount > 0 && <span className="text-emerald-400 ml-2">({doneCount} processed)</span>}
              </h2>
              <button
                onClick={() => setFiles([])}
                className="text-xs text-slate-500 hover:text-red-400 transition-colors"
              >
                Clear all
              </button>
            </div>

            {files.map(({ file, id, status, progress, score }) => (
              <FileItem
                key={id}
                file={file}
                status={status}
                progress={progress}
                score={score}
                onRemove={removeFile}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* AI Features Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="glass-card border border-primary-500/15"
      >
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-4 h-4 text-primary-400" />
          <h3 className="text-sm font-semibold text-white">AI Processing Pipeline</h3>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { step: '1', label: 'Parse', desc: 'Extract text & structure', icon: FileText },
            { step: '2', label: 'Extract', desc: 'Skills & experience NLP', icon: Bot },
            { step: '3', label: 'Match', desc: 'Compare to job requirements', icon: ArrowRight },
            { step: '4', label: 'Score', desc: 'Generate AI score 0-100', icon: Check },
          ].map(step => (
            <div key={step.step} className="text-center p-3 glass rounded-xl">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500/20 to-accent-500/20 rounded-lg flex items-center justify-center mx-auto mb-2 border border-primary-500/20">
                <step.icon className="w-4 h-4 text-primary-400" />
              </div>
              <p className="text-xs font-semibold text-white">{step.label}</p>
              <p className="text-xs text-slate-600 mt-0.5">{step.desc}</p>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Process Button */}
      <div className="flex gap-3">
        <button
          id="process-resumes-btn"
          onClick={processAll}
          disabled={files.length === 0 || isProcessing || pendingCount === 0}
          className="btn-primary flex-1 py-4 text-base disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing {files.length} resume{files.length !== 1 ? 's' : ''}...
            </>
          ) : (
            <>
              <Bot className="w-5 h-5" />
              Analyze with AI {files.length > 0 ? `(${pendingCount} pending)` : ''}
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  )
}
