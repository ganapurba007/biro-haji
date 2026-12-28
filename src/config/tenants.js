/**
 * tenants.js — Multi-tenant configuration & preset overrides for Sistem Internal Manajemen Travel Umroh & Haji.
 * Combines registered agencies from src/data/agencies.json with dedicated internal demo presets
 * (e.g., /arrofiq, /azzam, /surya-biro, or any dynamic slug).
 */
import { getAgencyBySlug, getRegisteredAgencies } from '../lib/agencies'

export const INTERNAL_TENANT_OVERRIDES = {
  arrofiq: {
    name: 'PT Ar-Rofiq Wisata Haramain',
    shortName: 'AR-ROFIQ',
    subName: 'Umroh & Haji Khusus',
    ppiuNumber: 'SK Kemenag RI No. 512/2021',
    pihkNumber: 'SK Kemenag RI No. 118/2023',
    invoicePrefix: 'ARQ',
    colors: {
      brand: '#047857',
      accent: '#d97706'
    },
    contact: {
      phone: '+62 21 7890 1234',
      email: 'admin@arrofiqwisata.co.id',
      whatsapp: '6281290001122',
      address: 'Jl. Tebet Raya No. 42, Tebet, Jakarta Selatan 12810'
    }
  },
  azzam: {
    name: 'PT Azzam Berkah Madinah',
    shortName: 'AZZAM',
    subName: 'Tour & Travel Syariah',
    ppiuNumber: 'SK Kemenag RI No. 904/2022',
    pihkNumber: 'SK Kemenag RI No. 310/2023',
    invoicePrefix: 'AZM',
    colors: {
      brand: '#1e3a8a',
      accent: '#f59e0b'
    },
    contact: {
      phone: '+62 274 551 889',
      email: 'halo@azzamtravel.id',
      whatsapp: '6281328007788',
      address: 'Jl. Kaliurang KM 6.5 No. 18, Sleman, DI Yogyakarta 55281'
    }
  }
}

/**
 * Resolve complete tenant configuration for the internal management system.
 *
 * @param {string} [slug]
 * @returns {object}
 */
export function getTenantConfig(slug) {
  const cleanSlug = slug && typeof slug === 'string' ? slug.trim().toLowerCase() : 'default-biro'
  const base = getAgencyBySlug(cleanSlug)
  const override = INTERNAL_TENANT_OVERRIDES[cleanSlug]

  if (!override) {
    return base
  }

  return {
    ...base,
    ...override,
    colors: {
      ...base.colors,
      ...(override.colors || {})
    },
    contact: {
      ...base.contact,
      ...(override.contact || {})
    },
    bankAccounts: (base.bankAccounts || []).map((b) => ({
      ...b,
      accountName: override.name || base.name
    })),
    isCustom: false
  }
}

/**
 * List featured tenant presets for quick demo switching in the portal.
 */
export function getFeaturedTenants() {
  const registered = getRegisteredAgencies().slice(0, 4)
  const extras = Object.entries(INTERNAL_TENANT_OVERRIDES).map(([slug, item]) => ({
    slug,
    name: item.name,
    shortName: item.shortName,
    subName: item.subName,
    logo: null,
    brandColor: item.colors.brand,
    accentColor: item.colors.accent
  }))
  return [...registered, ...extras]
}
