/**
 * formatters.js — Currency, date, and Indonesian "terbilang" formatting helpers.
 */

export function formatRupiah(amount) {
  const num = Number(amount) || 0
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(num)
}

export function formatDateId(dateStr) {
  if (!dateStr) return '-'
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(d)
}

const SATUAN = ['', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas']

function toWords(n) {
  if (n < 12) return SATUAN[n]
  if (n < 20) return `${toWords(n - 10)} Belas`
  if (n < 100) return `${toWords(Math.floor(n / 10))} Puluh ${toWords(n % 10)}`.trim()
  if (n < 200) return `Seratus ${toWords(n - 100)}`.trim()
  if (n < 1000) return `${toWords(Math.floor(n / 100))} Ratus ${toWords(n % 100)}`.trim()
  if (n < 2000) return `Seribu ${toWords(n - 1000)}`.trim()
  if (n < 1000000) return `${toWords(Math.floor(n / 1000))} Ribu ${toWords(n % 1000)}`.trim()
  if (n < 1000000000) return `${toWords(Math.floor(n / 1000000))} Juta ${toWords(n % 1000000)}`.trim()
  if (n < 1000000000000) return `${toWords(Math.floor(n / 1000000000))} Miliar ${toWords(n % 1000000000)}`.trim()
  return String(n)
}

export function terbilangRupiah(amount) {
  const num = Math.floor(Number(amount) || 0)
  if (num <= 0) return 'Nol Rupiah'
  return `${toWords(num).replace(/\s+/g, ' ').trim()} Rupiah`
}
