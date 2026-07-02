import { NavLink, useNavigate } from 'react-router-dom'
import { Home, Search, Plus, MessageCircle, User } from 'lucide-react'

export default function BottomNav() {
  const navigate = useNavigate()

  const item = ({ isActive }) =>
    `flex flex-col items-center gap-1 px-3 py-1.5 text-[10px] font-medium transition-colors ${
      isActive ? 'text-clay' : 'text-ink/45'
    }`

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white/95 backdrop-blur md:hidden">
      {/* Imigongo strip along the top edge of the bar */}
      <div className="flex h-[3px] w-full overflow-hidden">
        <div className="h-full flex-1 bg-imi-black" />
        <div className="h-full flex-1 bg-imi-white" />
        <div className="h-full flex-1 bg-imi-rust" />
        <div className="h-full flex-1 bg-imi-black" />
        <div className="h-full flex-1 bg-imi-white" />
        <div className="h-full flex-1 bg-imi-rust" />
      </div>

      <div className="flex items-center justify-between px-4 py-2">
        <NavLink to="/" end className={item}>
          <Home size={20} />
          Home
        </NavLink>
        <NavLink to="/browse" className={item}>
          <Search size={20} />
          Imyuga
        </NavLink>

        <button
          onClick={() => navigate('/post-job')}
          className="-mt-6 flex h-12 w-12 items-center justify-center rounded-full bg-clay text-white shadow-lg shadow-clay/40 transition-transform active:scale-90"
          aria-label="Post a job"
        >
          <Plus size={24} />
        </button>

        <NavLink to="/messages" className={item}>
          <MessageCircle size={20} />
          Chats
        </NavLink>
        <NavLink to="/join" className={item}>
          <User size={20} />
          Profile
        </NavLink>
      </div>
    </nav>
  )
}
