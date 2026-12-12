import { brandName, dispatchNumber, dispatchTel } from '../data/brand'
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
  'tire change': 'We can install a usable spare. If you do not have one, ask dispatch about mobile tire replacement.',
  'jump start': 'We can help with a jump start or check mobile battery replacement availability.',
  lockout: 'For lockout help, call dispatch with your location and vehicle year, make, and model.',
  'my location': 'Have your street address, cross streets, or highway exit ready so dispatch can estimate arrival time.',
  tow: 'Call dispatch to ask about towing availability and get a quote.',
  fuel: 'Dispatch can check fuel delivery availability for your location and fuel type.',
  price: 'Dispatch confirms pricing before sending a technician. Your quote depends on the service and location.',
  hours: 'Roadside dispatch is open 24/7.',
  phone: 'Use the tap-to-call button below for 24/7 dispatch.',
  default: 'I can help you find the right tire, battery, lockout, or fuel service. What do you need?',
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
    { role: 'bot', text: `Welcome to ${brandName}. What roadside service do you need?` },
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
        className="chat-trigger fixed right-6 z-50 w-14 h-14 bg-rs-red hover:bg-rs-red-light rounded-full flex items-center justify-center shadow-lg shadow-rs-red/30 transition-colors"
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
            className="chat-panel fixed right-6 z-50 w-[360px] max-w-[calc(100vw-48px)] bg-rs-dark border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="border-b border-rs-red/60 bg-rs-black p-4 flex items-center gap-3">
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
                        ? 'border border-rs-red/45 bg-rs-black text-rs-white rounded-br-md'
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
              href={dispatchTel}
              className="call-cta gap-2 px-5 text-xl"
            >
              <Phone size={12} />
              Need help now? Call {dispatchNumber}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
