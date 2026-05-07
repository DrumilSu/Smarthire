import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useInView } from 'framer-motion'
import {
  Sparkles, Zap, Brain, Target, BarChart3, Shield,
  ArrowRight, Check, Star, ChevronRight, Play,
  Users, Clock, TrendingUp, Award, FileText, Search
} from 'lucide-react'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import { TESTIMONIALS, PRICING_PLANS } from '../lib/mockData'

// Animated counter
function AnimatedStat({ value, label, suffix = '', prefix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5 }}
      className="text-center"
    >
      <div className="text-4xl lg:text-5xl font-bold gradient-text mb-2">
        {prefix}{value}{suffix}
      </div>
      <p className="text-slate-400 text-sm font-medium">{label}</p>
    </motion.div>
  )
}

function FeatureCard({ icon: Icon, title, description, gradient, delay = 0 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="glass-hover glass-card group"
    >
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-glow-sm group-hover:shadow-glow transition-all duration-300`}>
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">{title}</h3>
      <p className="text-slate-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
  )
}

const features = [
  {
    icon: Brain,
    title: 'AI-Powered NLP Scoring',
    description: 'Advanced natural language processing analyzes resumes contextually, not just by keywords. Understand candidate potential like never before.',
    gradient: 'from-primary-500 to-accent-500',
  },
  {
    icon: Target,
    title: 'Semantic Skill Matching',
    description: 'Beyond keyword matching — our AI understands semantic relationships between skills, finding hidden gems your keyword ATS would miss.',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    icon: Zap,
    title: 'Instant Resume Parsing',
    description: 'Parse PDF, Word, and text resumes in seconds. Extract skills, experience, education, and generate structured candidate profiles automatically.',
    gradient: 'from-amber-500 to-orange-600',
  },
  {
    icon: BarChart3,
    title: 'Hiring Analytics Dashboard',
    description: 'Real-time insights into your hiring pipeline. Track conversion rates, time-to-hire, skill demand trends, and recruiter productivity.',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    icon: Users,
    title: 'Candidate Ranking Engine',
    description: 'Composite AI scoring across skills, experience, education, and role fit. Rank candidates objectively and reduce unconscious bias.',
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'SOC2 compliant, GDPR ready. All candidate data is encrypted at rest and in transit. Role-based access control for your team.',
    gradient: 'from-cyan-500 to-blue-600',
  },
]

function DashboardPreview() {
  return (
    <div className="relative">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary-500/20 via-transparent to-transparent rounded-3xl blur-2xl" />
      
      {/* Dashboard mockup */}
      <div className="relative glass rounded-2xl border border-white/10 overflow-hidden shadow-card">
        {/* Top bar */}
        <div className="bg-dark-900/80 border-b border-white/5 px-6 py-3 flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/70" />
            <div className="w-3 h-3 rounded-full bg-amber-500/70" />
            <div className="w-3 h-3 rounded-full bg-emerald-500/70" />
          </div>
          <div className="flex-1 bg-dark-800 rounded-lg h-6 flex items-center px-3">
            <span className="text-slate-600 text-xs">app.smarthire.ai/dashboard</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 bg-dark-950/50">
          <div className="grid grid-cols-3 gap-3 mb-4">
            {[
              { label: 'Candidates', value: '1,284', color: 'text-accent-400' },
              { label: 'Avg Score', value: '78.4', color: 'text-primary-400' },
              { label: 'Hired', value: '43', color: 'text-emerald-400' },
            ].map(stat => (
              <div key={stat.label} className="glass rounded-xl p-3 text-center">
                <div className={`text-xl font-bold ${stat.color}`}>{stat.value}</div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Candidate list */}
          <div className="space-y-2">
            {[
              { name: 'Alexandra Chen', score: 94, skill: 'React, TypeScript', status: 'Shortlisted', color: 'text-emerald-400' },
              { name: 'Liam O\'Connor', score: 88, skill: 'Python, ML', status: 'Interview', color: 'text-amber-400' },
              { name: 'Marcus Williams', score: 91, skill: 'Go, Distributed', status: 'Shortlisted', color: 'text-emerald-400' },
            ].map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.15 }}
                className="glass rounded-xl p-3 flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-xs font-bold">
                  {c.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-white truncate">{c.name}</p>
                  <p className="text-xs text-slate-600 truncate">{c.skill}</p>
                </div>
                <div className={`text-sm font-bold ${c.color}`}>{c.score}</div>
                <div className="text-xs glass px-2 py-0.5 rounded-full border border-white/8 text-slate-400">{c.status}</div>
              </motion.div>
            ))}
          </div>

          {/* Mini chart */}
          <div className="mt-4 p-3 glass rounded-xl">
            <div className="flex items-end gap-1 h-12 justify-between">
              {[40, 65, 55, 80, 70, 90, 85].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: 0 }}
                  animate={{ height: `${h}%` }}
                  transition={{ delay: 1 + i * 0.08, duration: 0.5, ease: 'easeOut' }}
                  className="flex-1 rounded-sm"
                  style={{ background: `linear-gradient(to top, #6366f1, #3b82f6)`, opacity: 0.6 + i * 0.05 }}
                />
              ))}
            </div>
            <p className="text-xs text-slate-600 mt-2">Weekly hiring trend</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark-950 bg-glow-gradient">
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background effects */}
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px] bg-accent-500/8 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left - Copy */}
            <div>
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-primary-500/30 text-sm text-primary-300 font-medium mb-6"
              >
                <Sparkles className="w-4 h-4" />
                AI-Powered Resume Screening Platform
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 leading-tight tracking-tight"
              >
                Hire Smarter
                <br />
                <span className="gradient-text">with AI</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-lg text-slate-400 mb-8 leading-relaxed max-w-lg"
              >
                Automate resume screening with advanced NLP. Screen 1,000+ resumes in minutes, 
                rank candidates by AI scores, and make better hiring decisions — 60% faster.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4 mb-10"
              >
                <Link to="/register" id="hero-cta-primary" className="btn-primary text-base px-8 py-4 animate-pulse-glow">
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </Link>
                <button id="hero-demo-btn" className="btn-secondary text-base px-6 py-4">
                  <Play className="w-4 h-4" /> Watch Demo
                </button>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap items-center gap-6 text-sm text-slate-500"
              >
                {['No credit card required', 'Setup in 5 minutes', 'Cancel anytime'].map(t => (
                  <span key={t} className="flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-emerald-500" /> {t}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right - Dashboard Preview */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block animate-float"
            >
              <DashboardPreview />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 border-y border-white/5 bg-dark-900/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedStat value="60" suffix="%" label="Faster Resume Screening" />
            <AnimatedStat value="35" suffix="%" label="Better Skill Match Precision" />
            <AnimatedStat value="1,000" suffix="+" label="Resumes Processed" />
            <AnimatedStat value="200" suffix="+" label="API Requests / Minute" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="badge badge-screening mb-4">Platform Features</span>
              <h2 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                Everything you need to
                <br />
                <span className="gradient-text">hire smarter</span>
              </h2>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                From AI resume parsing to candidate ranking — SmartHire gives you a complete 
                intelligent hiring workflow out of the box.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} {...feature} delay={i * 0.08} />
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-dark-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">How SmartHire Works</h2>
            <p className="text-slate-400 max-w-xl mx-auto">From upload to hire in four intelligent steps</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-8 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-primary-600 via-accent-500 to-primary-600 opacity-30" />

            {[
              { step: '01', icon: FileText, title: 'Upload Resumes', desc: 'Drag & drop PDF/Word files. Bulk upload supported.' },
              { step: '02', icon: Brain, title: 'AI Parses & Scores', desc: 'NLP extracts skills, experience, and generates AI scores.' },
              { step: '03', icon: Search, title: 'Match & Rank', desc: 'Semantic matching against job requirements. Auto-ranked.' },
              { step: '04', icon: Users, title: 'Hire the Best', desc: 'Review top candidates with AI insights and summaries.' },
            ].map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="text-center relative"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center shadow-glow relative z-10">
                  <step.icon className="w-7 h-7 text-white" />
                </div>
                <div className="text-xs text-primary-400 font-mono font-semibold mb-2">{step.step}</div>
                <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Loved by Recruiters</h2>
            <p className="text-slate-400">What hiring teams say about SmartHire</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card glass-hover"
              >
                <div className="flex gap-1 mb-4">
                  {Array(t.rating).fill(0).map((_, j) => (
                    <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white text-sm font-bold`}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{t.author}</p>
                    <p className="text-slate-500 text-xs">{t.role} · {t.company}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-dark-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Simple, Transparent Pricing</h2>
            <p className="text-slate-400">Start free, scale as you grow. No hidden fees.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {PRICING_PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`glass-card relative ${plan.popular ? 'border-primary-500/40 shadow-glow-sm scale-105' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                    <span className="px-4 py-1 bg-gradient-to-r from-primary-600 to-accent-600 text-white text-xs font-semibold rounded-full shadow-glow-sm">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br ${plan.gradient} mb-4`}>
                  <Zap className="w-5 h-5 text-white" />
                </div>

                <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-4">{plan.description}</p>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl font-bold text-white">${plan.price}</span>
                  <span className="text-slate-500 text-sm">/{plan.period}</span>
                </div>

                <ul className="space-y-2.5 mb-8">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-slate-300">
                      <Check className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/register"
                  id={`pricing-cta-${plan.name.toLowerCase()}`}
                  className={`w-full block text-center py-3 rounded-xl font-semibold text-sm transition-all duration-200 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white hover:shadow-glow'
                      : 'glass border border-white/10 text-white hover:border-primary-500/30 hover:bg-white/5'
                  }`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card animated-border"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-primary-500/5 via-accent-500/5 to-primary-500/5 rounded-2xl" />
            <div className="relative z-10 py-8">
              <Sparkles className="w-12 h-12 text-primary-400 mx-auto mb-6" />
              <h2 className="text-4xl font-bold text-white mb-4">
                Ready to hire smarter?
              </h2>
              <p className="text-slate-400 mb-8 text-lg max-w-xl mx-auto">
                Join 500+ companies using SmartHire to automate resume screening 
                and build better teams, faster.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <Link to="/register" id="bottom-cta-btn" className="btn-primary text-base px-8 py-4">
                  Start Free Trial <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="mailto:hello@smarthire.ai" className="btn-secondary text-base px-6 py-4">
                  Talk to Sales
                </a>
              </div>
              <p className="text-slate-600 text-sm mt-6">Free 14-day trial. No credit card required.</p>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
