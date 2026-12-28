/**
 * agencies.js — Pure functions for agency profile resolution and multi-tenant mockup fallback.
 */
import baseCompanyData from '../data/company.json'
import agenciesRegistry from '../data/agencies.json'

/**
 * Convert slug string to Title Case words (e.g. "surya-biro" -> "Surya Biro")
 *
 * @param {string} slug
 * @returns {string}
 */
export function slugToTitle(slug) {
  if (!slug || typeof slug !== 'string') return ''
  return slug
    .replace(/[_-]+/g, ' ')
    .trim()
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ')
}

/**
 * Get initials from title (e.g. "Surya Biro" -> "SB")
 *
 * @param {string} title
 * @returns {string}
 */
export function getInitials(title) {
  if (!title || typeof title !== 'string') return 'DB'
  const words = title.trim().split(/\s+/)
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase()
  return (words[0].charAt(0) + words[1].charAt(0)).toUpperCase()
}

/**
 * Get the list of all registered agency presets.
 *
 * @returns {Array<{ slug: string, name: string, shortName: string, subName: string, logo: string, brandColor: string, accentColor: string }>}
 */
export function getRegisteredAgencies() {
  const list = []
  const agencies = agenciesRegistry?.agencies || {}

  for (const [slug, item] of Object.entries(agencies)) {
    list.push({
      slug,
      name: item.name || slugToTitle(slug),
      shortName: item.shortName || slugToTitle(slug).split(' ')[0] || 'BIRO',
      subName: item.subName || 'Umroh & Haji',
      logo: item.logo || null,
      brandColor: item.colors?.brand || '#047857',
      accentColor: item.colors?.accent || '#f59e0b'
    })
  }

  return list
}

/**
 * Generate a clean uppercase invoice prefix from a slug (e.g. "surya-biro" -> "SURYA").
 *
 * @param {string} slug
 * @returns {string}
 */
export function buildInvoicePrefix(slug) {
  if (!slug || typeof slug !== 'string') return 'DEMO'
  const first = slug.trim().split(/[-_]+/)[0] || 'DEMO'
  return first.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8) || 'DEMO'
}

const DEFAULT_BANK_ACCOUNTS = [
  { bank: 'Bank Syariah Indonesia (BSI)', accountNumber: '7123-4567-8900', accountName: 'PT Amanah Haramain Wisata' },
  { bank: 'Bank Mandiri', accountNumber: '124-00-0987654-3', accountName: 'PT Amanah Haramain Wisata' },
  { bank: 'BCA Syariah', accountNumber: '019-2837-465', accountName: 'PT Amanah Haramain Wisata' }
]

/**
 * Retrieve and construct a complete agency profile by slug.
 * If the slug is not found in agencies.json but is a non-empty string,
 * it dynamically synthesizes a realistic agency profile so ANY input slug works!
 *
 * @param {string} [slug]
 * @returns {object} Full merged agency object
 */
export function getAgencyBySlug(slug) {
  const defaultSlug = agenciesRegistry?.default || 'default-biro'
  const cleanSlug = slug && typeof slug === 'string' ? slug.trim().toLowerCase() : ''
  const targetSlug = cleanSlug || defaultSlug

  const registered = agenciesRegistry?.agencies?.[targetSlug]

  // Clone base company data
  const merged = JSON.parse(JSON.stringify(baseCompanyData))

  // 1. If found in registry
  if (registered) {
    merged.slug = targetSlug
    if (registered.name) merged.name = registered.name
    merged.shortName = registered.shortName || slugToTitle(targetSlug).split(' ')[0]
    merged.subName = registered.subName || 'Biro Umroh & Haji'
    if (registered.tagline) merged.tagline = registered.tagline
    if (registered.about) merged.about = registered.about
    if (registered.vision) merged.vision = registered.vision
    merged.logo = registered.logo || null
    merged.initials = getInitials(merged.name)
    merged.ppiuNumber = registered.ppiuNumber || 'SK Kemenag RI No. 812/2020'
    merged.pihkNumber = registered.pihkNumber || 'SK Kemenag RI No. 245/2022'
    merged.invoicePrefix = registered.invoicePrefix || buildInvoicePrefix(targetSlug)
    merged.bankAccounts = registered.bankAccounts || DEFAULT_BANK_ACCOUNTS.map(b => ({
      ...b,
      accountName: merged.name
    }))
    merged.colors = {
      brand: registered.colors?.brand || '#047857',
      accent: registered.colors?.accent || '#f59e0b'
    }
    if (registered.contact) {
      merged.contact = {
        ...merged.contact,
        ...registered.contact
      }
    }
    merged.isCustom = false
    return merged
  }

  // 2. If it's default slug
  if (!cleanSlug || targetSlug === defaultSlug) {
    return {
      ...merged,
      slug: defaultSlug,
      name: merged.name || 'Demo Biro Umroh dan Haji',
      shortName: 'DEMO',
      subName: 'Biro Umroh & Haji',
      logo: null,
      initials: 'DB',
      ppiuNumber: 'SK Kemenag RI No. 812/2020',
      pihkNumber: 'SK Kemenag RI No. 245/2022',
      invoicePrefix: 'DEMO',
      bankAccounts: DEFAULT_BANK_ACCOUNTS,
      isCustom: false,
      colors: {
        brand: '#047857',
        accent: '#f59e0b'
      }
    }
  }

  // 3. Dynamic synthesis for arbitrary client mockup slug (e.g. "surya-biro", "arrofiq", "azzam")
  const title = slugToTitle(cleanSlug)
  const words = title.split(' ')
  const shortName = words[0].toUpperCase()
  const subName = words.slice(1).join(' ') || 'Haramain Travel'
  const fullName = title.toLowerCase().includes('biro') || title.toLowerCase().includes('travel') || title.toLowerCase().includes('tour') ? title : `${title} Tour & Travel`

  return {
    ...merged,
    slug: cleanSlug,
    name: fullName,
    shortName,
    subName,
    initials: getInitials(title),
    ppiuNumber: 'SK Kemenag RI No. 812/2020',
    pihkNumber: 'SK Kemenag RI No. 245/2022',
    invoicePrefix: buildInvoicePrefix(cleanSlug),
    bankAccounts: DEFAULT_BANK_ACCOUNTS.map(b => ({
      ...b,
      accountName: fullName
    })),
    isCustom: true,
    tagline: `Penyelenggara Ibadah Haji Khusus & Umroh Amanah — ${title}`,
    about: `${title} adalah biro perjalanan ibadah umroh dan haji khusus resmi terpercaya yang mengutamakan kenyamanan jamaah, kepastian 5 Pasti Umroh, dan bimbingan ibadah sesuai sunnah.`,
    logo: null, // Will display stylized badge monogram
    colors: {
      brand: '#047857', // Default vibrant emerald
      accent: '#f59e0b' // Default warm gold amber
    }
  }
}

export const formatAgencyNameFromSlug = slugToTitle
