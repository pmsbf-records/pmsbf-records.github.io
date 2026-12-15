import { Hono } from 'hono'

// The Worker in front of the static site. API routes live under /api; the
// rest falls through to the built assets (single-page-application mode).
type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

app.get('/api/health', (c) => c.json({ ok: true }))

// Demos from /demos. Wire this to email, a D1 table or a shared inbox; for now
// it validates the submission and acknowledges with a reference.
app.post('/api/demos', async (c) => {
  const body = await c.req.json<Record<string, unknown>>().catch(() => null)
  if (!body || typeof body !== 'object') return c.json({ error: 'Send a JSON body.' }, 400)
  const str = (k: string) => (typeof body[k] === 'string' ? (body[k] as string).trim() : '')
  if (!str('name')) return c.json({ error: 'Enter your name.', field: 'name' }, 400)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(str('email'))) return c.json({ error: 'Enter an email address we can reply to.', field: 'email' }, 400)
  if (!str('artist')) return c.json({ error: 'Enter the name you release under.', field: 'artist' }, 400)
  if (!/^(https?:\/\/|www\.)\S+\.\S+$/i.test(str('link'))) return c.json({ error: 'Paste a link that starts with https://', field: 'link' }, 400)
  if (str('message').length > 2000) return c.json({ error: 'Keep your note under 2,000 characters.', field: 'message' }, 400)
  const ref = 'PMSBF-' + crypto.randomUUID().slice(0, 8).toUpperCase()
  return c.json({ ok: true, ref }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
