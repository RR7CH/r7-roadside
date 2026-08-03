import { PassThrough } from 'node:stream'
import { StrictMode } from 'react'
import { renderToPipeableStream } from 'react-dom/server'
import App from './App'
import { getPrerenderPaths, getSeoData, getSitemapPaths } from './seo'

export { getPrerenderPaths, getSeoData, getSitemapPaths }

export function render(pathname) {
  return new Promise((resolve, reject) => {
    let html = ''
    let didError = false
    const output = new PassThrough()

    output.setEncoding('utf8')
    output.on('data', (chunk) => {
      html += chunk
    })
    output.on('end', () => {
      if (didError) reject(new Error(`SSR completed with an error for ${pathname}`))
      else resolve(html)
    })
    output.on('error', reject)

    const stream = renderToPipeableStream(
      <StrictMode>
        <App initialPathname={pathname} />
      </StrictMode>,
      {
        onAllReady() {
          stream.pipe(output)
        },
        onShellError(error) {
          reject(error)
        },
        onError(error) {
          didError = true
          console.error(error)
        },
      },
    )
  })
}
