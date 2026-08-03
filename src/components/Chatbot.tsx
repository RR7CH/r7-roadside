import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send, Phone, MapPin, Wrench } from 'lucide-react'

interface Message {
  role: 'user' | 'bot'
  text: string
}

const QUICK_REPLIES = [
  { label: 'Tire Change', icon: Wrench },
  { label: 'Jump Start', icon: Phone },
  { label: 'Lockout', icon: Phone },
  { label: 'My Location', icon: MapPin },
]

const BOT_RESPONSES: Record<string, string> = {
  'tire change': 'We can change your flat tire in about 15 minutes. Our mobile tire replacement service starts at $75. What\'s your location?',
  'jump start': 'Dead battery? We\'ll get you running in minutes. Jump starts start at $55. We can also replace your battery on-site. Where are you located?',
  'lockout': 'Locked out? Our damage-free lockout service starts at $60. We can unlock any make/model. What\'s your location?',
  'my location': 'Click the "Use my location" button on our map section, or tell us your intersection/address and we\'ll give you an ETA.',
  'tow': 'We offer emergency towing starting at $75. Local and long-distance available. Flatbed and wheel-lift trucks. What\'s your location?',
  'fuel': 'Ran out of gas? We\'ll deliver enough to get you to the nearest station. Fuel delivery starts at $50. Where are you?',
  'price': 'Our pricing: Tire Change $75 | Jump Start $55 | Lockout $60 | Fuel $50 | Towing $75 | Winching $95. We price match any lower quote!',
  'hours': 'We\'re open 24/7/365. Accidents don\'t sleep and neither do we. Call (346) 446-7304 anytime.',
  'phone': 'Call us now at (346) 446-7304 or (346) 273-1662. Both lines are open 24/7.',
  'default': 'I can help with tire changes, jump starts, lockouts, fuel delivery, towing, and winching. What service do you need? Or call (346) 446-7304 for immediate dispatch.',
}

function getBotResponse(input: string): string {
  const lower = input.toLowerCase()
  for (const [key, response] of Object.entries(BOT_RESPONSES)) {
    if (lower.includes(key)) return response
  }
  return BOT_RESPONSES.default
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    { role: 'bot', text: 'Hey! I\'m R7 Roadside Assistant. Need a hand? I can help you get service fast — tire changes, jump starts, lockouts, fuel delivery, and more. What do you need?' },
  ])
  const [input, setInput] = useState('')
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  const sendMessage = (text: string) => {
    if (!text.trim()) return
    const userMsg: Message = { role: 'user', text }
    setMessages((prev) => [...prev, userMsg])
    setInput('')

    setTimeout(() => {
      const botMsg: Message = { role: 'bot', text: getBotResponse(text) }
      setMessages((prev) => [...prev, botMsg])
    }, 600)
  }

  return (
    <>
      {/* Toggle button */}
      <motion.button
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close R7 roadside chat' : 'Open R7 roadside chat'}
        aria-expanded={open}
        aria-controls="r7-chat-panel"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-rs-red hover:bg-rs-red-light rounded-full flex items-center justify-center shadow-lg shadow-rs-red/30 transition-colors"
      >
        {open ? <X className="text-white" size={24} /> : <MessageCircle className="text-white" size={24} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            id="r7-chat-panel"
            role="dialog"
            aria-label="R7 roadside chat assistant"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-48px)] bg-rs-dark border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-rs-red p-4 flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="text-white" size={20} />
              </div>
              <div>
                <div className="font-heading text-lg text-white">R7 Assistant</div>
                <div className="flex items-center gap-1 text-xs text-white/70">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  Online — Replies instantly
                </div>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="h-80 overflow-y-auto p-4 space-y-3">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm ${
                      m.role === 'user'
                        ? 'bg-rs-red text-white rounded-br-md'
                        : 'bg-rs-black text-rs-white border border-white/10 rounded-bl-md'
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Quick replies */}
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {QUICK_REPLIES.map((qr) => (
                <button
                  key={qr.label}
                  onClick={() => sendMessage(qr.label)}
                  className="flex items-center gap-1 bg-rs-black border border-white/10 hover:border-rs-red text-xs text-rs-gray hover:text-rs-white px-3 py-1.5 rounded-full transition-colors"
                >
                  <qr.icon size={12} />
                  {qr.label}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-white/10 flex gap-2">
              <input
                type="text"
                aria-label="Message R7 roadside assistant"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
                placeholder="Type your message..."
                className="flex-1 bg-rs-black border border-white/10 rounded-lg px-3 py-2 text-sm text-rs-white focus:border-rs-red focus:outline-none transition-colors"
              />
              <button
                onClick={() => sendMessage(input)}
                aria-label="Send chat message"
                className="w-9 h-9 bg-rs-red hover:bg-rs-red-light rounded-lg flex items-center justify-center transition-colors"
              >
                <Send className="text-white" size={16} />
              </button>
            </div>

            {/* Call CTA */}
            <a
              href="tel:+13464467304"
              className="flex items-center justify-center gap-2 bg-rs-black border-t border-white/5 py-2 text-xs text-rs-gray hover:text-rs-white transition-colors"
            >
              <Phone size={12} />
              Need help now? Call (346) 446-7304
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
