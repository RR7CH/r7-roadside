import { Phone } from 'lucide-react'
import { dispatchNumber, dispatchTel } from '../data/brand'

export default function StickyCallBar() {
  return (
    <div className="mobile-dispatch fixed inset-x-0 bottom-0 z-50 bg-rs-gold md:hidden">
      <a href={dispatchTel} className="call-cta w-full gap-2 rounded-none px-3 text-lg">
        <Phone size={18} aria-hidden="true" />
        <span className="flex flex-wrap items-center justify-center gap-x-2 leading-none">
          <span className="whitespace-nowrap">24/7 Dispatch · Tap to Call</span>
          <span className="whitespace-nowrap">{dispatchNumber}</span>
        </span>
      </a>
    </div>
  )
}
