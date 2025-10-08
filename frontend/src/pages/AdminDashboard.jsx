import { useEffect, useState } from 'react'
import axios from 'axios'

export default function AdminDashboard(){
  const [pending, setPending] = useState([])
  const [members, setMembers] = useState([])

  const auth = { headers: { Authorization: `Bearer ${localStorage.getItem('adminToken')||''}` } }

  async function load(){
    const [p, m] = await Promise.all([
      axios.get('/api/admin/pending', auth),
      axios.get('/api/admin/members', auth)
    ])
    setPending(p.data)
    setMembers(m.data)
  }

  useEffect(()=>{ load() },[])

  async function approve(id){ await axios.post(`/api/admin/approve/${id}`, {}, auth); load() }
  async function reject(id){ await axios.post(`/api/admin/reject/${id}`, {}, auth); load() }

  return (
    <div className="grid md:grid-cols-2 gap-8">
      <section>
        <h3 className="text-xl font-semibold mb-3">Pending Requests</h3>
        <div className="grid gap-3">
          {pending.map(p => (
            <div key={p._id} className="rounded-xl border border-black/10 dark:border-white/10 p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">{p.fullName}</p>
                <p className="text-sm opacity-70">{p.email} · {p.department} · {p.year} · {p.rollNo}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={()=>approve(p._id)} className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white">Approve</button>
                <button onClick={()=>reject(p._id)} className="px-3 py-1.5 rounded-lg bg-rose-600 text-white">Reject</button>
              </div>
            </div>
          ))}
          {pending.length===0 && <p className="opacity-70">No pending requests.</p>}
        </div>
      </section>
      <section>
        <h3 className="text-xl font-semibold mb-3">Members</h3>
        <div className="grid gap-3">
          {members.map(m => (
            <div key={m._id} className="rounded-xl border border-black/10 dark:border-white/10 p-4">
              <p className="font-medium">{m.fullName} <span className="opacity-70">({m.rollNo})</span></p>
              <p className="text-sm opacity-70">{m.email} · {m.department} · {m.year}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}


