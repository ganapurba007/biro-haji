import { describe, it, expect, beforeEach } from 'vitest'
import { setActivePinia, createPinia } from 'pinia'
import { useInternalStore } from '@/stores/useInternalStore'
import { buildSiskopatuhRows } from '@/lib/siskopatuhExport'

describe('buildSiskopatuhRows', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('maps jamaah into Siskopatuh Excel columns accurately', () => {
    const store = useInternalStore()
    store.initTenant('default-biro')

    const rows = buildSiskopatuhRows(store.state.jamaah, {
      getKloterById: store.getKloterById,
      getAgentName: store.getAgentName,
      getJamaahFinancials: store.getJamaahFinancials
    })

    expect(rows.length).toBe(store.state.jamaah.length)
    const first = rows[0]
    expect(first['No']).toBe(1)
    expect(first['Kode Booking']).toBe(store.state.jamaah[0].bookingCode)
    expect(first['Nama Sesuai Paspor']).toBe(store.state.jamaah[0].fullName)
    expect(first['NIK']).toBe(store.state.jamaah[0].nik)
    expect(first['Nama Ayah Kandung']).toBe(store.state.jamaah[0].fatherName)
    expect(first['Vaksin Meningitis']).toBeDefined()
    expect(first['Varian Kamar']).toBe(store.state.jamaah[0].variant)
  })
})
