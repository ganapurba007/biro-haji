import { describe, it, expect, beforeEach, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import { setActivePinia, createPinia } from 'pinia'
import PublicCekStatusView from '@/views/PublicCekStatusView.vue'
import { useInternalStore } from '@/stores/useInternalStore'

vi.mock('vue-router', () => ({
  RouterLink: {
    template: '<a :href="to"><slot /></a>',
    props: ['to']
  }
}))

describe('PublicCekStatusView', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('displays jamaah status when searched by valid booking code', async () => {
    const store = useInternalStore()
    store.initTenant('default-biro')
    const sample = store.state.jamaah[0]

    const wrapper = mount(PublicCekStatusView)
    await wrapper.find('input').setValue(sample.bookingCode)
    await wrapper.find('form').trigger('submit.prevent')

    expect(wrapper.text()).toContain(sample.fullName)
    expect(wrapper.text()).toContain('Ringkasan Biaya & Riwayat Cicilan')
    expect(wrapper.text()).toContain('Progres Kelengkapan Berkas')
  })

  it('shows not-found state for unknown query', async () => {
    const store = useInternalStore()
    store.initTenant('default-biro')

    const wrapper = mount(PublicCekStatusView)
    await wrapper.find('input').setValue('TIDAK-ADA-999')
    await wrapper.find('form').trigger('submit.prevent')

    expect(wrapper.text()).toContain('Data Jamaah Tidak Ditemukan')
  })
})
