/// <reference types="node" />

import { StrictMode } from 'react'
import { renderToPipeableStream } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { Writable } from 'node:stream'
import App from './App'

export function render(path: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    let renderError: unknown
    let finished = false
    let timeout: ReturnType<typeof setTimeout>
    let abort: (() => void) | undefined

    const fail = (error: unknown) => {
      if (finished) return
      finished = true
      clearTimeout(timeout)
      reject(error)
    }

    timeout = setTimeout(() => {
      abort?.()
      fail(new Error(`Timed out while pre-rendering ${path}`))
    }, 30000)

    const stream = renderToPipeableStream(
      <StrictMode>
        <StaticRouter location={path}>
          <App />
        </StaticRouter>
      </StrictMode>,
      {
        onAllReady() {
          const output = new Writable({
            write(
              chunk: Buffer,
              _encoding: BufferEncoding,
              callback: (error?: Error | null) => void,
            ) {
              chunks.push(Buffer.from(chunk))
              callback()
            },
          })

          output.on('error', fail)
          output.on('finish', () => {
            if (renderError) fail(renderError)
            else {
              finished = true
              clearTimeout(timeout)
              resolve(Buffer.concat(chunks).toString('utf8'))
            }
          })
          stream.pipe(output)
        },
        onShellError: fail,
        onError(error) {
          renderError = error
          console.error(`Pre-render error on ${path}:`, error)
        },
      },
    )

    abort = stream.abort
  })
}
