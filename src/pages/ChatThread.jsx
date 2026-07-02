import { useState, useRef, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ShieldCheck, Send, Navigation } from 'lucide-react'
import { conversations, artisans } from '../data/mockData'

function initials(name) {
  return name.split(' ').map((p) => p[0]).slice(0, 2).join('')
}

export default function ChatThread() {
  const { id } = useParams()
  const navigate = useNavigate()
  const conversation = conversations.find((c) => c.id === id)
  const artisan = conversation ? artisans.find((a) => a.id === conversation.artisanId) : null
  const [messages, setMessages] = useState(conversation?.messages || [])
  const [draft, setDraft] = useState('')
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  if (!conversation || !artisan) {
    return (
      <div className="mx-auto max-w-2xl px-5 py-20 text-center">
        <p className="text-ink/60">Conversation not found.</p>
        <Link to="/messages" className="mt-3 inline-block text-clay hover:underline">
          Back to chats
        </Link>
      </div>
    )
  }

  const send = (e) => {
    e.preventDefault()
    if (!draft.trim()) return
    setMessages((prev) => [
      ...prev,
      { id: `local-${Date.now()}`, from: 'client', text: draft.trim(), time: 'Now' },
    ])
    setDraft('')
  }

  return (
    <div className="mx-auto flex h-[calc(100vh-64px)] max-w-2xl flex-col px-0 sm:px-5">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-ink/10 bg-white px-4 py-3">
        <button onClick={() => navigate('/messages')} className="text-ink/60 hover:text-ink">
          <ArrowLeft size={20} />
        </button>
        <div className="relative shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-display text-xs font-semibold text-paper">
            {initials(artisan.name)}
          </div>
          <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-white bg-sage" />
        </div>
        <div className="min-w-0 flex-1">
          <Link to={`/artisan/${artisan.id}`} className="flex items-center gap-1 font-medium text-ink hover:underline">
            {artisan.name}
            {artisan.verified && <ShieldCheck size={13} className="text-sage" />}
          </Link>
          <p className="text-xs text-sage">Online now</p>
        </div>
        <button
          onClick={() => navigate(`/track/${artisan.id}`)}
          className="flex items-center gap-1.5 rounded-full border border-ink/15 px-3 py-1.5 text-xs font-medium text-ink/70 hover:border-clay hover:text-clay"
        >
          <Navigation size={13} /> Track
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-3 overflow-y-auto bg-paper-dim/40 px-4 py-5">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.from === 'client' ? 'justify-end' : 'justify-start'}`}>
            <div
              className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed shadow-sm ${
                m.from === 'client'
                  ? 'rounded-br-sm bg-clay text-white'
                  : 'rounded-bl-sm border border-ink/10 bg-white text-ink'
              }`}
            >
              {m.text}
              <div className={`mt-1 text-[10px] ${m.from === 'client' ? 'text-white/70' : 'text-ink/40'}`}>
                {m.time}
              </div>
            </div>
          </div>
        ))}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form onSubmit={send} className="flex items-center gap-2 border-t border-ink/10 bg-white px-4 py-3">
        <input
          type="text"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 rounded-full border border-ink/15 bg-paper px-4 py-2.5 text-sm outline-none focus:border-clay"
        />
        <button
          type="submit"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-clay text-white transition-transform active:scale-90"
          aria-label="Send message"
        >
          <Send size={16} />
        </button>
      </form>
    </div>
  )
}
