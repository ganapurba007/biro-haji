/**
 * whatsapp.js — Pure helpers for normalizing WhatsApp numbers and building pre-filled wa.me URLs.
 */

/**
 * Normalize Indonesian phone/WhatsApp numbers to international digits (e.g. 62812...).
 *
 * @param {string} rawNumber
 * @returns {string}
 */
export function formatWhatsAppNumber(rawNumber) {
  if (!rawNumber || typeof rawNumber !== 'string') return ''
  const digits = rawNumber.replace(/[^0-9]/g, '')
  if (!digits) return ''
  if (digits.startsWith('0')) {
    return `62${digits.slice(1)}`
  }
  return digits
}

/**
 * Build a WhatsApp wa.me URL with an optional pre-filled message.
 *
 * @param {string} rawNumber
 * @param {string} [message='']
 * @returns {string}
 */
export function buildWhatsAppUrl(rawNumber, message = '') {
  const formatted = formatWhatsAppNumber(rawNumber)
  if (!formatted) return '#'
  if (!message || !message.trim()) {
    return `https://wa.me/${formatted}`
  }
  return `https://wa.me/${formatted}?text=${encodeURIComponent(message.trim())}`
}

/**
 * Build a pre-filled WhatsApp registration/inquiry message for a specific package.
 *
 * @param {object} project
 * @param {string} [agencyName='Biro Umroh & Haji']
 * @returns {string}
 */
export function buildPackageWhatsAppMessage(project, agencyName = 'Biro Umroh & Haji') {
  if (!project) return buildGeneralWhatsAppMessage(agencyName)
  const details = [project.category, project.duration, project.client ? `Maskapai: ${project.client}` : '']
    .filter(Boolean)
    .join(', ')
  return `Assalamu'alaikum ${agencyName}, saya ingin mendaftar / berkonsultasi mengenai paket "${project.title}" (${details}). Mohon informasi jadwal keberangkatan & rincian pendaftarannya. Terima kasih.`
}

/**
 * Build a pre-filled WhatsApp inquiry message for a service program.
 *
 * @param {object} service
 * @param {string} [agencyName='Biro Umroh & Haji']
 * @returns {string}
 */
export function buildServiceWhatsAppMessage(service, agencyName = 'Biro Umroh & Haji') {
  if (!service) return buildGeneralWhatsAppMessage(agencyName)
  return `Assalamu'alaikum ${agencyName}, saya tertarik untuk mendaftar / berkonsultasi mengenai program "${service.title}". Mohon informasi detail & jadwalnya. Terima kasih.`
}

/**
 * Build a general pre-filled WhatsApp consultation/registration message.
 *
 * @param {string} [agencyName='Biro Umroh & Haji']
 * @returns {string}
 */
export function buildGeneralWhatsAppMessage(agencyName = 'Biro Umroh & Haji') {
  return `Assalamu'alaikum ${agencyName}, saya ingin berkonsultasi dan mendaftar program ibadah umroh / haji. Mohon informasi paket dan jadwal keberangkatan terbaru. Terima kasih.`
}

