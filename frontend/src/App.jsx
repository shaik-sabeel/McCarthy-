import { Outlet, NavLink } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import './App.css'

function App() {
  const { user, logout } = useAuth()

  return (
    <div className="min-h-dvh bg-gradient-to-b from-violet-50 to-blue-50 dark:from-slate-900 dark:to-slate-950 text-slate-900 dark:text-slate-100">
      <header className="sticky top-0 backdrop-blur supports-[backdrop-filter]:bg-white/60 dark:supports-[backdrop-filter]:bg-slate-900/60 border-b border-black/5 dark:border-white/10 z-50">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <NavLink to="/" className="font-semibold tracking-tight text-xl text-violet-600">
            McCarthy Club
          </NavLink>
          <nav className="flex items-center gap-4 text-sm">
            <NavLink 
              to="/about" 
              className={({isActive}) => isActive ? 'text-violet-600 font-medium' : 'hover:text-violet-600 transition'}
            >
              About
            </NavLink>
            <NavLink 
              to="/events" 
              className={({isActive}) => isActive ? 'text-violet-600 font-medium' : 'hover:text-violet-600 transition'}
            >
              Events
            </NavLink>
            <NavLink 
              to="/community" 
              className={({isActive}) => isActive ? 'text-violet-600 font-medium' : 'hover:text-violet-600 transition'}
            >
              Community
            </NavLink>
            <NavLink 
              to="/gallery" 
              className={({isActive}) => isActive ? 'text-violet-600 font-medium' : 'hover:text-violet-600 transition'}
            >
              Gallery
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({isActive}) => isActive ? 'text-violet-600 font-medium' : 'hover:text-violet-600 transition'}
            >
              Contact
            </NavLink>
            
            {user ? (
              <div className="flex items-center gap-3">
                <NavLink 
                  to={`/profile/${user.rollNo}`}
                  className="text-violet-600 hover:text-violet-700 font-medium"
                >
                  {user.name}
                </NavLink>
                <button 
                  onClick={logout}
                  className="px-3 py-1.5 text-sm bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <NavLink 
                  to="/login" 
                  className="px-3 py-1.5 text-sm text-slate-700 dark:text-slate-300 hover:text-violet-600 transition"
                >
                  Login
                </NavLink>
                <NavLink 
                  to="/register" 
                  className="inline-flex items-center rounded-full px-4 py-2 bg-gradient-to-r from-violet-600 to-blue-600 text-white hover:from-violet-700 hover:to-blue-700 transition shadow-lg"
                >
                  Join Club
                </NavLink>
              </div>
            )}
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-10">
        <Outlet />
      </main>
      <footer className="border-t border-black/5 dark:border-white/10 py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between text-sm opacity-80">
          <p>© {new Date().getFullYear()} McCarthy Club. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-violet-600 transition">Twitter</a>
            <a href="#" className="hover:text-violet-600 transition">Instagram</a>
            <a href="#" className="hover:text-violet-600 transition">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
