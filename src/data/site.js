export const EMAIL = 'studioyuzuu@gmail.com'
export const EMAIL_URL = `mailto:${EMAIL}`
export const WHATSAPP_NUMBER = '918778810790'
export const WHATSAPP_DISPLAY = '+91 87788 10790'

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Yuzuu Studio! I'd like to discuss a project. Could you tell me more about your services?"

export function whatsappUrl(message = DEFAULT_WHATSAPP_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
