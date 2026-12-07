// Bildkontroll på enheten. Modellen laddas först när den behövs.
const ACCEPT = [
  'prayer rug',
  'washbasin',
  'bathtub',
  'soap dispenser',
  'tub',
  'basin',
  'sink',
  'faucet',
  'water jug',
]

type Model = { classify: (img: HTMLImageElement, topk: number) => Promise<{ className: string; probability: number }[]> }
let model: Promise<Model> | null = null

function load(): Promise<Model> {
  model ??= (async () => {
    const tf = await import('@tensorflow/tfjs')
    await tf.ready()
    const mobilenet = await import('@tensorflow-models/mobilenet')
    return (await mobilenet.load({ version: 2, alpha: 1.0 })) as unknown as Model
  })().catch((e) => {
    model = null
    throw e
  })
  return model
}

export function preload() {
  void load().catch(() => undefined)
}

export interface Verdict {
  ok: boolean
  top: string
}

export async function verifyPhoto(file: File): Promise<Verdict> {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const m = await load()
    const preds = await m.classify(img, 8)
    const hit = preds.find((p) => p.probability > 0.08 && ACCEPT.some((a) => p.className.toLowerCase().includes(a)))
    return { ok: !!hit, top: (hit ?? preds[0])?.className.split(',')[0] ?? '' }
  } finally {
    URL.revokeObjectURL(url)
  }
}
