import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

/* Makes /api/contact work during `npm run dev`, using .env.local values.
   On a real host, api/contact.js runs as a serverless function instead. */
function contactApi() {
  return {
    name: 'contact-api-dev',
    configureServer(server) {
      server.middlewares.use('/api/contact', async (req, res, next) => {
        if (req.method !== 'POST') return next()
        try {
          let raw = ''
          for await (const chunk of req) raw += chunk
          req.body = raw ? JSON.parse(raw) : {}
          const { default: handler } = await import('./api/contact.js')
          let status = 200
          const mockRes = {
            setHeader() {},
            status(code) { status = code; return this },
            json(payload) {
              res.statusCode = status
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify(payload))
              return this
            },
          }
          await handler(req, mockRes)
        } catch (error) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(JSON.stringify({ ok: false, error: error?.message || 'Dev API error' }))
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ''))
  return {
    plugins: [react(), contactApi()],
    server: { port: 5173, open: true },
  }
})
