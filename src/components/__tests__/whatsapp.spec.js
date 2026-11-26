import { describe, it, expect } from 'vitest'
import {
  formatWhatsAppNumber,
  buildWhatsAppUrl,
  buildPackageWhatsAppMessage,
  buildServiceWhatsAppMessage,
  buildGeneralWhatsAppMessage
} from '@/lib/whatsapp'

describe('WhatsApp URL & Pre-filled Message Helpers', () => {
  it('normalizes Indonesian 08xx and +62 numbers to 62xxx', () => {
    expect(formatWhatsAppNumber('082138125177')).toBe('6282138125177')
    expect(formatWhatsAppNumber('+62 812 3456 7890')).toBe('6281234567890')
    expect(formatWhatsAppNumber('628112345678')).toBe('628112345678')
    expect(formatWhatsAppNumber('')).toBe('')
  })

  it('builds wa.me URL with URL-encoded pre-filled text', () => {
    const url = buildWhatsAppUrl('081234567890', 'Halo Admin')
    expect(url).toBe('https://wa.me/6281234567890?text=Halo%20Admin')
  })

  it('builds package-specific pre-filled message containing package title and details', () => {
    const msg = buildPackageWhatsAppMessage(
      {
        title: 'Paket Umroh Reguler Awal Musim Bintang 5',
        category: 'Umroh Reguler',
        duration: '9 Hari',
        client: 'Saudia Airlines (Direct)'
      },
      'Tsabita Pratama Tour'
    )
    expect(msg).toContain('Tsabita Pratama Tour')
    expect(msg).toContain('Paket Umroh Reguler Awal Musim Bintang 5')
    expect(msg).toContain('9 Hari')
    expect(msg).toContain('Saudia Airlines (Direct)')
  })

  it('builds service-specific and general pre-filled messages', () => {
    const serviceMsg = buildServiceWhatsAppMessage({ title: 'Umroh Plus' }, 'Demo Biro')
    expect(serviceMsg).toContain('Umroh Plus')
    expect(serviceMsg).toContain('Demo Biro')

    const generalMsg = buildGeneralWhatsAppMessage('Demo Biro')
    expect(generalMsg).toContain('Demo Biro')
  })
})

