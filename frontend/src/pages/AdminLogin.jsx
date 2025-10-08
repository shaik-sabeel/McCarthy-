import { useState } from 'react'
import axios from 'axios'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState(null)

  async function submit(e){
    e.preventDefault()
    try {
      const res = await axios.post('/api/admin/login', { email, password })
      localStorage.setItem('adminToken', res.data.token)
      setStatus('Logged in! Go to Dashboard.')
    } catch (err) {
      setStatus(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <form onSubmit={submit} className="max-w-md mx-auto grid gap-3">
      <h2 className="text-2xl font-bold">Admin Login</h2>
      <input className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-4 py-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input type="password" className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-4 py-3" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button className="mt-2 inline-flex justify-center rounded-xl px-5 py-3 bg-violet-600 text-white hover:bg-violet-500 transition">Login</button>
      {status && <p className="opacity-80 text-sm">{status}</p>}
    </form>
  )
}


