import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'
import { motion } from 'framer-motion'
import { useAuth } from '../contexts/AuthContext'

export default function Profile(){
  const { rollNo } = useParams()
  const navigate = useNavigate()
  const { user: currentUser } = useAuth()
  const [user, setUser] = useState(null)
  const [editing, setEditing] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const isOwnProfile = currentUser?.rollNo === rollNo

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`/api/users/${rollNo}`)
        setUser(res.data)
      } catch (err) {
        setError('User not found')
      } finally {
        setLoading(false)
      }
    }
    fetchUser()
  }, [rollNo])

  const handleSave = async () => {
    if (!currentUser) return
    setSaving(true)
    setError('')
    
    try {
      const token = localStorage.getItem('memberToken')
      const res = await axios.put(`/api/users/${rollNo}`, user, { 
        headers: { Authorization: `Bearer ${token}` } 
      })
      setUser(res.data)
      setEditing(false)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile')
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-violet-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">User Not Found</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-6">{error}</p>
        <button 
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-violet-600 text-white rounded-xl hover:bg-violet-700 transition"
        >
          Go Home
        </button>
      </div>
    )
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      {/* Profile Header */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/20 p-8 mb-8">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="relative">
            {user.profileImageUrl ? (
              <img 
                src={user.profileImageUrl} 
                alt={user.fullName}
                className="w-32 h-32 rounded-full object-cover border-4 border-white dark:border-slate-700 shadow-lg"
              />
            ) : (
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-violet-400 to-blue-500 flex items-center justify-center text-white text-4xl font-bold border-4 border-white dark:border-slate-700 shadow-lg">
                {user.fullName?.charAt(0)?.toUpperCase()}
              </div>
            )}
            {isOwnProfile && (
              <button
                onClick={() => setEditing(!editing)}
                className="absolute -bottom-2 -right-2 w-10 h-10 bg-violet-600 text-white rounded-full flex items-center justify-center hover:bg-violet-700 transition shadow-lg"
              >
                ✏️
              </button>
            )}
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
              {user.fullName}
            </h1>
            <p className="text-lg text-violet-600 font-semibold mb-2">
              {user.rollNo}
            </p>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              {user.email}
            </p>
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              <span className="px-3 py-1 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 rounded-full text-sm">
                {user.department}
              </span>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm">
                {user.year}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Details */}
      <div className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 dark:border-slate-700/20 p-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
          Profile Information
        </h2>

        {error && (
          <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl text-red-700 dark:text-red-400 text-sm mb-6">
            {error}
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Department
            </label>
            <input
              disabled={!editing}
              value={user.department || ''}
              onChange={(e) => setUser({...user, department: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="Department"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Year
            </label>
            <input
              disabled={!editing}
              value={user.year || ''}
              onChange={(e) => setUser({...user, year: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="Year"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Profile Image URL
            </label>
            <input
              disabled={!editing}
              value={user.profileImageUrl || ''}
              onChange={(e) => setUser({...user, profileImageUrl: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="https://example.com/your-photo.jpg"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
              Bio
            </label>
            <textarea
              disabled={!editing}
              rows="4"
              value={user.bio || ''}
              onChange={(e) => setUser({...user, bio: e.target.value})}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-500 focus:ring-2 focus:ring-violet-500 focus:border-transparent transition resize-none disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="Tell us about yourself..."
            />
          </div>
        </div>

        {isOwnProfile && (
          <div className="flex gap-4 mt-8">
            {!editing ? (
              <button
                onClick={() => setEditing(true)}
                className="px-6 py-3 bg-violet-600 text-white font-semibold rounded-xl hover:bg-violet-700 transition"
              >
                Edit Profile
              </button>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-xl hover:bg-emerald-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  onClick={() => setEditing(false)}
                  className="px-6 py-3 bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-xl hover:bg-slate-300 dark:hover:bg-slate-600 transition"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </motion.div>
  )
}


