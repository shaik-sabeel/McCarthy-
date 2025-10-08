import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Events(){
  const [events, setEvents] = useState([])
  useEffect(()=>{ (async()=>{ const res = await axios.get('/api/events'); setEvents(res.data) })() },[])
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {events.map(ev => (
        <div key={ev._id} className="rounded-2xl overflow-hidden bg-white/70 dark:bg-white/5 border border-black/5 dark:border-white/10 shadow">
          {ev.posterImageUrl && <img src={ev.posterImageUrl} alt="" className="aspect-video object-cover" />}
          <div className="p-4">
            <h3 className="font-semibold text-lg">{ev.title}</h3>
            <p className="text-sm opacity-70">{new Date(ev.date).toLocaleDateString()}</p>
            <p className="mt-2 opacity-90 text-sm">{ev.description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}


