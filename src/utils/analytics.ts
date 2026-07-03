export function trackEvent(eventName: string, params: GtagParams = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return

  window.gtag('event', eventName, params)
}

export function trackBookingInquiry(serviceType: string, source?: string) {
  trackEvent('booking_inquiry', {
    service: serviceType,
    source,
    page_path: window.location.pathname,
  })
}

export function trackBookingError(source?: string) {
  trackEvent('booking_error', {
    source,
    page_path: window.location.pathname,
  })
}

export function setupPhoneClickTracking() {
  const handlePhoneClick = (event: MouseEvent) => {
    const target = event.target instanceof Element ? event.target : null
    const link = target?.closest<HTMLAnchorElement>('a[href^="tel:"]')

    if (!link) return

    trackEvent('phone_click', {
      phone_number: link.href.replace(/^tel:/, ''),
      link_text: link.textContent?.trim().replace(/\s+/g, ' ').slice(0, 80) || 'phone_link',
      page_path: window.location.pathname,
    })
  }

  document.addEventListener('click', handlePhoneClick, true)
  return () => document.removeEventListener('click', handlePhoneClick, true)
}
