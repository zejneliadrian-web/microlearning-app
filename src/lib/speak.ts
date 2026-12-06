let utter: SpeechSynthesisUtterance | null = null

export function arabicVoiceAvailable(): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false
  return window.speechSynthesis.getVoices().some((v) => v.lang.toLowerCase().startsWith('ar'))
}

/** Reads Arabic with the browser's speech synthesis. Returns false if no Arabic voice exists. */
export function speakArabic(text: string, rate = 0.6): boolean {
  if (!('speechSynthesis' in window)) return false
  const voice = window.speechSynthesis.getVoices().find((v) => v.lang.toLowerCase().startsWith('ar'))
  if (!voice) return false
  window.speechSynthesis.cancel()
  utter = new SpeechSynthesisUtterance(text.replaceAll('۝', ','))
  utter.voice = voice
  utter.lang = voice.lang
  utter.rate = rate
  window.speechSynthesis.speak(utter)
  return true
}

export function stopSpeaking() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel()
}
