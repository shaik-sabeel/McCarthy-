export default function Contact(){
  return (
    <form className="max-w-xl mx-auto grid gap-3">
      <h2 className="text-3xl font-bold">Contact Us</h2>
      <input placeholder="Name" className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-4 py-3" />
      <input placeholder="Email" className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-4 py-3" />
      <textarea rows="4" placeholder="Message" className="rounded-xl border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 px-4 py-3" />
      <button className="mt-2 inline-flex justify-center rounded-xl px-5 py-3 bg-violet-600 text-white hover:bg-violet-500 transition">Send</button>
      <div className="flex gap-3 text-sm opacity-80 mt-2">
        <a href="#">Twitter</a>
        <a href="#">Instagram</a>
        <a href="#">LinkedIn</a>
      </div>
    </form>
  )
}


