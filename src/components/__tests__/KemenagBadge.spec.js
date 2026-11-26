import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import KemenagBadge from '@/components/ui/KemenagBadge.vue'

describe('KemenagBadge Component', () => {
  it('renders full Kemenag badge by default', () => {
    const wrapper = mount(KemenagBadge)
    expect(wrapper.text()).toContain('Izin Resmi Kemenag RI')
    expect(wrapper.text()).toContain('PPIU & PIHK')
  })

  it('renders compact Kemenag badge when compact prop is true', () => {
    const wrapper = mount(KemenagBadge, { props: { compact: true } })
    expect(wrapper.text()).toContain('Berizin Resmi Kemenag RI (PPIU & PIHK)')
  })
})

