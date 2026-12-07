// Edge function: tar emot prenumerationer (/register, /unregister) och skickar push (/tick, anropas varje minut av pg_cron).
import webpush from 'web-push'
import { createClient } from '@supabase/supabase-js'
import { dueNotifications, type Prefs } from './due.ts'

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'content-type, x-cron-secret',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}
const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors, 'Content-Type': 'application/json' } })

const db = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
  auth: { persistSession: false },
})

webpush.setVapidDetails(
  Deno.env.get('VAPID_SUBJECT') ?? 'mailto:admin@example.com',
  Deno.env.get('VAPID_PUBLIC_KEY')!,
  Deno.env.get('VAPID_PRIVATE_KEY')!,
)

const MODES = ['none', 'notice', 'alarm', 'both']
const IDS = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha']

function validPrefs(a: unknown, p: unknown): Prefs | null {
  if (typeof a !== 'object' || a === null) return null
  const alerts: Prefs['alerts'] = {}
  for (const id of IDS) {
    const v = (a as Record<string, unknown>)[id]
    if (typeof v !== 'string' || !MODES.includes(v)) return null
    alerts[id as keyof Prefs['alerts']] = v as never
  }
  if (typeof p !== 'number' || ![0, 10, 15, 30].includes(p)) return null
  return { alerts, prewarn: p }
}

async function register(req: Request) {
  const b = await req.json().catch(() => null)
  const sub = b?.subscription
  const prefs = validPrefs(b?.alerts, b?.prewarn)
  const endpoint = sub?.endpoint
  if (
    typeof endpoint !== 'string' ||
    !endpoint.startsWith('https://') ||
    endpoint.length > 1000 ||
    typeof sub?.keys?.p256dh !== 'string' ||
    typeof sub?.keys?.auth !== 'string' ||
    !prefs
  ) {
    return json({ error: 'bad request' }, 400)
  }
  const { error } = await db.from('push_subscriptions').upsert({
    endpoint,
    p256dh: sub.keys.p256dh,
    auth: sub.keys.auth,
    alerts: prefs.alerts,
    prewarn: prefs.prewarn,
    updated_at: new Date().toISOString(),
  })
  return error ? json({ error: 'db' }, 500) : json({ ok: true })
}

async function unregister(req: Request) {
  const b = await req.json().catch(() => null)
  if (typeof b?.endpoint !== 'string') return json({ error: 'bad request' }, 400)
  await db.from('push_subscriptions').delete().eq('endpoint', b.endpoint)
  return json({ ok: true })
}

async function tick(req: Request) {
  const secret = Deno.env.get('CRON_SECRET')
  if (!secret || req.headers.get('x-cron-secret') !== secret) return json({ error: 'forbidden' }, 403)

  const now = new Date()
  const { data: subs, error } = await db.from('push_subscriptions').select('*')
  if (error) return json({ error: 'db' }, 500)

  let sent = 0
  for (const s of subs ?? []) {
    for (const d of dueNotifications({ alerts: s.alerts, prewarn: s.prewarn }, now)) {
      // Dubblettskydd: unik (endpoint, key). Hoppa över om redan skickad.
      const ins = await db.from('push_sent').insert({ endpoint: s.endpoint, key: d.key })
      if (ins.error) continue
      try {
        await webpush.sendNotification(
          { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
          JSON.stringify({ title: d.title, body: d.body, tag: d.key }),
          { TTL: 600, urgency: 'high' },
        )
        sent++
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode
        if (code === 404 || code === 410) await db.from('push_subscriptions').delete().eq('endpoint', s.endpoint)
      }
    }
  }
  // städa gamla rader
  await db.from('push_sent').delete().lt('sent_at', new Date(Date.now() - 3 * 86400000).toISOString())
  return json({ ok: true, sent })
}

Deno.serve((req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors })
  if (req.method !== 'POST') return json({ error: 'method' }, 405)
  const path = new URL(req.url).pathname
  if (path.endsWith('/register')) return register(req)
  if (path.endsWith('/unregister')) return unregister(req)
  if (path.endsWith('/tick')) return tick(req)
  return json({ error: 'not found' }, 404)
})
