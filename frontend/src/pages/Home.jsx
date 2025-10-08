import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="space-y-20">
      {/* Hero Section */}
      <section className="grid md:grid-cols-2 gap-12 items-center min-h-[80vh]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-gradient-to-r from-violet-600 to-blue-600 bg-clip-text text-transparent">
            McCarthy Club
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
            Where ideas meet action — learn, build, and grow together. Join our vibrant community of innovators, creators, and dreamers.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            {user ? (
              <NavLink 
                to={`/profile/${user.rollNo}`}
                className="inline-flex items-center justify-center rounded-full px-8 py-4 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold shadow-lg hover:from-violet-700 hover:to-blue-700 transition-all transform hover:scale-105"
              >
                View Profile
              </NavLink>
            ) : (
              <>
                <NavLink 
                  to="/register" 
                  className="inline-flex items-center justify-center rounded-full px-8 py-4 bg-gradient-to-r from-violet-600 to-blue-600 text-white font-semibold shadow-lg hover:from-violet-700 hover:to-blue-700 transition-all transform hover:scale-105"
                >
                  Join the Club
                </NavLink>
                <NavLink 
                  to="/login" 
                  className="inline-flex items-center justify-center rounded-full px-8 py-4 border-2 border-violet-600 text-violet-600 font-semibold hover:bg-violet-600 hover:text-white transition-all"
                >
                  Sign In
                </NavLink>
              </>
            )}
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6, delay: 0.1 }}
          className="relative"
        >
          <div className="aspect-square rounded-3xl bg-gradient-to-br from-violet-200 via-blue-200 to-purple-200 dark:from-violet-800/40 dark:via-blue-800/40 dark:to-purple-800/40 shadow-2xl">
            <div className="absolute inset-4 rounded-2xl bg-white/20 dark:bg-white/10 backdrop-blur-sm"></div>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
            What We Offer
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Discover the opportunities and experiences that await you in our community
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Community Events",
              description: "Join workshops, seminars, and networking events designed to expand your horizons.",
              icon: "🎯"
            },
            {
              title: "Collaborative Projects",
              description: "Work on exciting projects with fellow members and build something amazing together.",
              icon: "🚀"
            },
            {
              title: "Learning Resources",
              description: "Access exclusive content, tutorials, and mentorship opportunities.",
              icon: "📚"
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-white/20 dark:border-slate-700/20 hover:shadow-xl transition-all"
            >
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-slate-900 dark:text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-violet-600 to-blue-600 rounded-3xl p-12 text-white"
        >
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join hundreds of students who are already part of our amazing community
          </p>
          {!user && (
            <NavLink 
              to="/register"
              className="inline-flex items-center justify-center rounded-full px-8 py-4 bg-white text-violet-600 font-semibold shadow-lg hover:bg-gray-100 transition-all transform hover:scale-105"
            >
              Join Now
            </NavLink>
          )}
        </motion.div>
      </section>
    </div>
  )
}


