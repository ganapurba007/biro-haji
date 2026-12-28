import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useInternalStore } from '@/stores/useInternalStore'

describe('useInternalStore (Multi-tenant, RBAC & Transactions)', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('initializes tenant with realistic seed data and isolates localStorage per slug', () => {
    const store = useInternalStore()
    store.initTenant('arrofiq')

    expect(store.tenant.name).toBe('PT Ar-Rofiq Wisata Haramain')
    expect(store.state.kloters.length).toBeGreaterThanOrEqual(3)
    expect(store.state.jamaah.length).toBeGreaterThanOrEqual(12)
    expect(localStorage.getItem('sistem_umroh_arrofiq')).toBeTruthy()
    expect(localStorage.getItem('sistem_umroh_azzam')).toBeNull()
  })

  it('filters visibleJamaah by agentId when logged in as Agen Cabang', () => {
    const store = useInternalStore()
    store.initTenant('default-biro')

    store.loginAs('admin')
    const allCount = store.visibleJamaah.length
    expect(allCount).toBe(store.state.jamaah.length)

    store.loginAs('agent', 'AGN-BDG')
    expect(store.isAgent).toBe(true)
    expect(store.visibleJamaah.length).toBeLessThan(allCount)
    expect(store.visibleJamaah.every((j) => j.agentId === 'AGN-BDG')).toBe(true)
  })

  it('records payment with sequential receipt number and updates remaining bill', () => {
    const store = useInternalStore()
    store.initTenant('azzam')
    store.loginAs('staff')

    const target = store.state.jamaah.find((j) => store.getJamaahFinancials(j).remainingBill >= 2000000)
    const beforeRemaining = store.getJamaahFinancials(target).remainingBill

    const receipt = store.recordPayment(target.id, {
      date: '2026-12-28',
      termName: 'Cicilan Demo',
      amount: 2000000,
      bank: 'BSI',
      method: 'Transfer Manual',
      reference: 'TRF-TEST-01',
      notes: ''
    })

    expect(receipt.receiptNumber).toMatch(/^KWT-AZM-202612-\d{3}$/)
    expect(store.getJamaahFinancials(target).remainingBill).toBe(beforeRemaining - 2000000)
  })

  it('adds billed souvenir to totalBill and resets demo data cleanly', () => {
    const store = useInternalStore()
    store.initTenant('arrofiq')
    store.loginAs('admin')

    const target = store.state.jamaah[0]
    const initialBill = store.getJamaahFinancials(target).totalBill

    store.updateSouvenirStatus(target.id, 'SUV-06', {
      status: 'Diserahkan',
      billedToInvoice: true
    })

    expect(store.getJamaahFinancials(target).totalBill).toBe(initialBill + 380000)

    store.resetDemoData()
    const resetTarget = store.state.jamaah.find((j) => j.id === target.id)
    expect(store.getJamaahFinancials(resetTarget).totalBill).toBe(initialBill)
  })

  it('finds jamaah by booking code, NIK, or phone for public status check', () => {
    const store = useInternalStore()
    store.initTenant('default-biro')

    const sample = store.state.jamaah[0]
    expect(store.findJamaahByQuery(sample.bookingCode)?.id).toBe(sample.id)
    expect(store.findJamaahByQuery(sample.nik)?.id).toBe(sample.id)
    expect(store.findJamaahByQuery('0000000000')).toBeNull()
  })
})
