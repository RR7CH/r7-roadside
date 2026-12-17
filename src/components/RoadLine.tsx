// The double yellow centre line from R7's logo and service card, used once
// as the seam between the hero and the services so the page reads as a road.
export default function RoadLine() {
  return (
    <div aria-hidden="true" className="road-line relative h-10 bg-rs-black">
      <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 flex-col gap-1.5">
        <span className="block h-1.5 bg-rs-gold" />
        <span className="block h-1.5 bg-rs-gold" />
      </div>
    </div>
  )
}
