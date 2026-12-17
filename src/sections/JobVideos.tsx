import { useEffect, useRef } from 'react'

const clips = [
  {
    src: '/videos/r7-soap-test.mp4',
    poster: '/videos/r7-soap-test.jpg',
    title: 'Tire change, then a soap leak check',
    label: 'Tire service',
  },
  {
    src: '/videos/r7-jump-start.mp4',
    poster: '/videos/r7-jump-start.jpg',
    title: 'Jump start, packed up and back on the road',
    label: 'Jump starts',
  },
]

function JobClip({ src, poster, title, label }: (typeof clips)[number]) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => undefined)
        } else {
          video.pause()
        }
      },
      { threshold: 0.35 },
    )
    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  return (
    <figure className="overflow-hidden rounded-xl border border-white/10 bg-rs-dark/90 shadow-[0_10px_30px_rgba(0,0,0,0.35)]">
      <video
        ref={ref}
        className="aspect-[9/16] w-full bg-black object-cover"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="none"
        controls
        aria-label={title}
      />
      <figcaption className="border-t-4 border-t-rs-red p-4">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-rs-gold">{label}</span>
        <p className="mt-1 text-sm text-rs-white">{title}</p>
      </figcaption>
    </figure>
  )
}

export default function JobVideos() {
  return (
    <section
      id="on-the-job"
      className="relative overflow-hidden bg-gradient-to-b from-rs-black via-[#1f2a33] to-rs-black py-16 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-[repeating-linear-gradient(90deg,#FACC15_0_48px,transparent_48px_80px)] opacity-70"
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-film-red">On the job</span>
        <h2 className="mt-3 text-4xl uppercase sm:text-6xl">Real R7 calls in Houston</h2>
        <div className="mt-3 h-1 w-24 rounded bg-rs-gold" aria-hidden="true" />
        <p className="mt-4 max-w-2xl leading-relaxed text-rs-gray">
          Short clips from real roadside jobs, filmed on the call.
        </p>
        <div className="mx-auto mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
          {clips.map((clip) => (
            <JobClip key={clip.src} {...clip} />
          ))}
        </div>
      </div>
    </section>
  )
}
