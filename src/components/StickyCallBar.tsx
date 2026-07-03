import { MessageCircle, Phone } from 'lucide-react'

export default function StickyCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#050505]/92 px-3 py-3 backdrop-blur-xl lg:hidden">
      <div className="mx-auto grid max-w-md grid-cols-[1fr_0.72fr] gap-2">
        <a
          href="tel:+13464467304"
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-rs-red text-base font-black text-white shadow-[0_12px_34px_rgba(196,30,30,0.36)]"
        >
          <Phone size={19} />
          Call R7 Now
        </a>
        <a
          href="sms:+13464467304"
          className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-white/14 bg-white/[0.06] text-base font-black text-white"
        >
          <MessageCircle size={18} />
          Text
        </a>
      </div>
    </div>
  )
}
