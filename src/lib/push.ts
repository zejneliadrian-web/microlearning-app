import type { AlertMode } from '../hooks/useStore'
import type { PrayerId } from './times'

const KEY = import.meta.env.VITE_VAPID_PUBLIC_KEY
const URL_BASE = import.meta.env.VITE_PUSH_URL?.replace(/\/$/, '')

export const pushConfigured = Boolean(KEY && URL_BASE)

export const pushSupported = () =>
  typeof window !== 'undefined' && 'serviceWorker' in navigator && 'PushManager' in window

function keyBytes(b64url: string): Uint8Array<ArrayBuffer> {
  const pad = '='.repeat((4 - (b64url.length % 4)) % 4)
  const raw = atob((b64url + pad).replace(/-/g, '+').replace(/_/g, '/'))
  const out = new Uint8Array(new ArrayBuffer(raw.length))
  for (let i = 0; i < raw.length; i++) out[i] = raw.charCodeAt(i)
  return out
}

async function post(path: string, body: unknown) {
  const res = await fetch(`${URL_BASE}/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })
  if (!res.ok) throw new Error(`push ${path}: ${res.status}`)
}

export async function currentSubscription() {
  if (!pushSupported()) return null
  const reg = await navigator.serviceWorker.ready
  return reg.pushManager.getSubscription()
}

type Alerts = Record<PrayerId, AlertMode>

/** Slår på push: prenumererar i webbläsaren och sparar prenumerationen på servern. */
export async function enablePush(alerts: Alerts, prewarn: number) {
  const reg = await navigator.serviceWorker.ready
  const sub =
    (await reg.pushManager.getSubscription()) ??
    (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: keyBytes(KEY!) }))
  await post('register', { subscription: sub.toJSON(), alerts, prewarn })
}

/** Håller servern i synk när du ändrar inställningar. */
export async function syncPush(alerts: Alerts, prewarn: number) {
  const sub = await currentSubscription()
  if (sub) await post('register', { subscription: sub.toJSON(), alerts, prewarn })
}

export async function disablePush() {
  const sub = await currentSubscription()
  if (!sub) return
  await post('unregister', { endpoint: sub.endpoint }).catch(() => undefined)
  await sub.unsubscribe()
}
