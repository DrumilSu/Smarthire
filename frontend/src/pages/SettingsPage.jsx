import { useState } from 'react'
import { motion } from 'framer-motion'
import { Settings, User, Bell, Shield, Palette, Bot, Save, Check, Moon, Sun } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import { getInitials, getAvatarGradient } from '../lib/utils'
import toast from 'react-hot-toast'

const TABS = [
  { id: 'profile', label: 'Profile', icon: User },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'ai', label: 'AI Settings', icon: Bot },
  { id: 'appearance', label: 'Appearance', icon: Palette },
  { id: 'security', label: 'Security', icon: Shield },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('profile')
  const { user } = useAuth()
  const { toggleTheme, isDark } = useTheme()

  const [profile, setProfile] = useState({
    name: user?.name || 'Alex Johnson',
    email: user?.email || 'alex@company.com',
    company: user?.company || 'TechScale Inc.',
    title: 'Head of Talent',
    bio: 'Senior recruiter focused on engineering and product teams.',
  })

  const [aiSettings, setAiSettings] = useState({
    skillWeight: 40,
    experienceWeight: 35,
    educationWeight: 25,
    autoScore: true,
    semanticMatching: true,
    autoRank: true,
    minScore: 60,
  })

  const [notifications, setNotifications] = useState({
    emailNewApplicant: true,
    emailAiComplete: true,
    emailWeeklyReport: false,
    pushNewApplicant: true,
    pushStatusChange: true,
  })

  const handleSave = () => {
    toast.success('Settings saved successfully!')
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Settings className="w-6 h-6 text-primary-400" />
          Settings
        </h1>
        <p className="text-slate-400 text-sm mt-1">Manage your account and platform preferences</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-6">
        {/* Sidebar Tabs */}
        <div className="sm:w-52 flex-shrink-0">
          <div className="glass-card p-2 space-y-1">
            {TABS.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-primary-600/20 border border-primary-500/20 text-white'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className="glass-card space-y-6"
          >
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-base font-semibold text-white mb-5">Profile Information</h2>

                {/* Avatar */}
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${getAvatarGradient(profile.name)} flex items-center justify-center text-white text-xl font-bold`}>
                    {getInitials(profile.name)}
                  </div>
                  <div>
                    <button className="btn-secondary text-sm px-4 py-2">Change Avatar</button>
                    <p className="text-xs text-slate-500 mt-1.5">JPG, PNG or GIF. Max 2MB.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { label: 'Full Name', field: 'name', placeholder: 'Your name' },
                    { label: 'Email', field: 'email', type: 'email', placeholder: 'your@email.com' },
                    { label: 'Company', field: 'company', placeholder: 'Company name' },
                    { label: 'Job Title', field: 'title', placeholder: 'e.g. Head of Talent' },
                  ].map(field => (
                    <div key={field.field}>
                      <label className="text-xs text-slate-400 font-medium mb-1.5 block">{field.label}</label>
                      <input
                        type={field.type || 'text'}
                        value={profile[field.field]}
                        onChange={e => setProfile(p => ({ ...p, [field.field]: e.target.value }))}
                        placeholder={field.placeholder}
                        className="input-dark text-sm"
                      />
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="text-xs text-slate-400 font-medium mb-1.5 block">Bio</label>
                    <textarea
                      value={profile.bio}
                      onChange={e => setProfile(p => ({ ...p, bio: e.target.value }))}
                      rows={3}
                      className="input-dark text-sm resize-none"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* AI Settings */}
            {activeTab === 'ai' && (
              <div>
                <h2 className="text-base font-semibold text-white mb-2">AI Scoring Configuration</h2>
                <p className="text-slate-500 text-sm mb-6">Adjust how the AI weighs different candidate attributes</p>

                {/* Weight sliders */}
                <div className="space-y-5 mb-6">
                  {[
                    { label: 'Technical Skills Weight', field: 'skillWeight', color: 'primary' },
                    { label: 'Work Experience Weight', field: 'experienceWeight', color: 'accent' },
                    { label: 'Education Weight', field: 'educationWeight', color: 'emerald' },
                  ].map(item => (
                    <div key={item.field}>
                      <div className="flex items-center justify-between mb-2">
                        <label className="text-sm text-slate-300">{item.label}</label>
                        <span className="text-sm font-semibold text-white">{aiSettings[item.field]}%</span>
                      </div>
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={aiSettings[item.field]}
                        onChange={e => setAiSettings(a => ({ ...a, [item.field]: parseInt(e.target.value) }))}
                        className="w-full h-2 bg-dark-800 rounded-full appearance-none cursor-pointer accent-primary-500"
                      />
                    </div>
                  ))}

                  <div className="flex items-center justify-between p-3 glass rounded-xl">
                    <div>
                      <p className="text-sm text-slate-400">Total weight</p>
                      <p className={`text-sm font-semibold ${
                        aiSettings.skillWeight + aiSettings.experienceWeight + aiSettings.educationWeight === 100
                          ? 'text-emerald-400' : 'text-red-400'
                      }`}>
                        {aiSettings.skillWeight + aiSettings.experienceWeight + aiSettings.educationWeight}% (should equal 100%)
                      </p>
                    </div>
                    <Check className={`w-5 h-5 ${
                      aiSettings.skillWeight + aiSettings.experienceWeight + aiSettings.educationWeight === 100
                        ? 'text-emerald-400' : 'text-slate-600'
                    }`} />
                  </div>
                </div>

                {/* Toggles */}
                <div className="space-y-3">
                  {[
                    { label: 'Auto-score uploaded resumes', field: 'autoScore', desc: 'Automatically generate AI scores when resumes are uploaded' },
                    { label: 'Semantic skill matching', field: 'semanticMatching', desc: 'Use NLP to understand skill relationships beyond keywords' },
                    { label: 'Auto-rank candidates', field: 'autoRank', desc: 'Automatically rank candidates by AI score' },
                  ].map(toggle => (
                    <div key={toggle.field} className="flex items-start justify-between p-4 glass rounded-xl">
                      <div>
                        <p className="text-sm text-white font-medium">{toggle.label}</p>
                        <p className="text-xs text-slate-500 mt-0.5">{toggle.desc}</p>
                      </div>
                      <button
                        onClick={() => setAiSettings(a => ({ ...a, [toggle.field]: !a[toggle.field] }))}
                        className={`relative w-11 h-6 rounded-full transition-all duration-200 flex-shrink-0 ${
                          aiSettings[toggle.field] ? 'bg-primary-600' : 'bg-dark-800'
                        }`}
                      >
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all duration-200 ${
                          aiSettings[toggle.field] ? 'left-6' : 'left-1'
                        }`} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-4">
                  <label className="text-sm text-slate-300 mb-2 block">Minimum AI Score to Show ({aiSettings.minScore})</label>
                  <input
                    type="range" min="0" max="100" value={aiSettings.minScore}
                    onChange={e => setAiSettings(a => ({ ...a, minScore: parseInt(e.target.value) }))}
                    className="w-full accent-primary-500"
                  />
                  <div className="flex justify-between text-xs text-slate-600 mt-1">
                    <span>0</span><span>50</span><span>100</span>
                  </div>
                </div>
              </div>
            )}

            {/* Notifications */}
            {activeTab === 'notifications' && (
              <div>
                <h2 className="text-base font-semibold text-white mb-5">Notification Preferences</h2>
                <div className="space-y-3">
                  {[
                    { label: 'New applicant', field: 'emailNewApplicant', type: 'Email', desc: 'When a new resume is uploaded' },
                    { label: 'AI analysis complete', field: 'emailAiComplete', type: 'Email', desc: 'When AI scoring finishes' },
                    { label: 'Weekly report', field: 'emailWeeklyReport', type: 'Email', desc: 'Summary of hiring activity' },
                    { label: 'New applicant', field: 'pushNewApplicant', type: 'Push', desc: 'Browser push notification' },
                    { label: 'Status change', field: 'pushStatusChange', type: 'Push', desc: 'When candidate status updates' },
                  ].map(notif => (
                    <div key={notif.field} className="flex items-center justify-between p-4 glass rounded-xl">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="badge bg-slate-700/50 text-slate-400 text-xs border border-white/8">{notif.type}</span>
                          <p className="text-sm text-white">{notif.label}</p>
                        </div>
                        <p className="text-xs text-slate-500 mt-0.5 ml-12">{notif.desc}</p>
                      </div>
                      <button
                        onClick={() => setNotifications(n => ({ ...n, [notif.field]: !n[notif.field] }))}
                        className={`relative w-11 h-6 rounded-full transition-all duration-200 ${
                          notifications[notif.field] ? 'bg-primary-600' : 'bg-dark-800'
                        }`}
                      >
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${
                          notifications[notif.field] ? 'left-6' : 'left-1'
                        }`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Appearance */}
            {activeTab === 'appearance' && (
              <div>
                <h2 className="text-base font-semibold text-white mb-5">Appearance</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 glass rounded-xl">
                    <div className="flex items-center gap-3">
                      {isDark ? <Moon className="w-5 h-5 text-primary-400" /> : <Sun className="w-5 h-5 text-amber-400" />}
                      <div>
                        <p className="text-sm text-white font-medium">{isDark ? 'Dark Mode' : 'Light Mode'}</p>
                        <p className="text-xs text-slate-500">Toggle between dark and light interface</p>
                      </div>
                    </div>
                    <button
                      onClick={toggleTheme}
                      className={`relative w-11 h-6 rounded-full transition-all duration-200 ${isDark ? 'bg-primary-600' : 'bg-amber-500'}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-all ${isDark ? 'left-6' : 'left-1'}`} />
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Security */}
            {activeTab === 'security' && (
              <div>
                <h2 className="text-base font-semibold text-white mb-5">Security Settings</h2>
                <div className="space-y-4">
                  {[
                    { label: 'Current Password', placeholder: '••••••••' },
                    { label: 'New Password', placeholder: 'Minimum 8 characters' },
                    { label: 'Confirm New Password', placeholder: 'Repeat new password' },
                  ].map(field => (
                    <div key={field.label}>
                      <label className="text-xs text-slate-400 font-medium mb-1.5 block">{field.label}</label>
                      <input type="password" placeholder={field.placeholder} className="input-dark text-sm" />
                    </div>
                  ))}
                  <div className="pt-2">
                    <button className="btn-primary text-sm px-6 py-2.5">Update Password</button>
                  </div>

                  <div className="pt-4 border-t border-white/5">
                    <h3 className="text-sm font-semibold text-white mb-3">Danger Zone</h3>
                    <button className="px-4 py-2.5 text-sm text-red-400 border border-red-500/20 rounded-xl hover:bg-red-500/10 transition-all">
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Save Button */}
            <div className="pt-4 border-t border-white/5">
              <button id="save-settings-btn" onClick={handleSave} className="btn-primary text-sm px-6 py-2.5">
                <Save className="w-4 h-4" /> Save Changes
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
