export default function About(){
  return (
    <div className="grid gap-6">
      <section>
        <h2 className="text-3xl font-bold mb-2">About McCarthy</h2>
        <p className="opacity-80">Our mission is to foster collaboration, creativity, and growth through projects, workshops, and community events.</p>
      </section>
      <section>
        <h3 className="text-xl font-semibold">Core Team</h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-2">
          {[1,2,3].map(i => (
            <div key={i} className="rounded-2xl p-4 border border-black/10 dark:border-white/10 bg-white/70 dark:bg-white/5 hover:shadow transition">
              <div className="aspect-video rounded-xl bg-gradient-to-br from-violet-200 to-blue-200 dark:from-violet-800/30 dark:to-blue-800/30 mb-3" />
              <p className="font-medium">Member {i}</p>
              <p className="text-sm opacity-70">Role</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}


