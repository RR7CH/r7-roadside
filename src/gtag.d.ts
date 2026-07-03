export {}

declare global {
  type GtagParams = Record<string, string | number | boolean | undefined>

  interface Window {
    dataLayer?: unknown[]
    gtag?: (command: 'js' | 'config' | 'event', target: string | Date, params?: GtagParams) => void
  }
}
