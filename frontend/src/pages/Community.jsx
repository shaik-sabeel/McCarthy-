import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Community(){
  const [posts, setPosts] = useState([])
  const [text, setText] = useState('')
  const token = localStorage.getItem('memberToken')
  const auth = token ? { headers: { Authorization: `Bearer ${token}` } } : {}

  async function load(){
    const res = await axios.get('/api/posts')
    setPosts(res.data)
  }
  useEffect(()=>{ load() },[])

  async function createPost(){
    if(!token) return alert('Login required')
    if(!text.trim()) return
    await axios.post('/api/posts', { text }, auth)
    setText('')
    load()
  }

  return (
    <div className="grid gap-4 max-w-2xl mx-auto">
      <div className="rounded-xl border border-black/10 dark:border-white/10 p-3 flex gap-2">
        <input value={text} onChange={e=>setText(e.target.value)} placeholder="Share something..." className="flex-1 bg-transparent outline-none" />
        <button onClick={createPost} className="px-3 py-1.5 rounded-lg bg-violet-600 text-white">Post</button>
      </div>
      {posts.map(p => (
        <div key={p._id} className="rounded-xl border border-black/10 dark:border-white/10 p-4">
          <p className="text-sm opacity-70 mb-1">{p.authorName} · {p.authorRollNo}</p>
          <p>{p.text}</p>
        </div>
      ))}
    </div>
  )
}


