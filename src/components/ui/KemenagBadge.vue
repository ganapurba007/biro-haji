<script setup>
import { computed } from 'vue'
import { ShieldCheck } from 'lucide-vue-next'

const props = defineProps({
  variant: {
    type: String,
    default: 'light',
    validator: (v) => ['light', 'dark', 'gold'].includes(v)
  },
  compact: {
    type: Boolean,
    default: false
  }
})

const containerClasses = computed(() => {
  switch (props.variant) {
    case 'dark':
      return 'bg-emerald-950/90 text-emerald-100 border-emerald-700/70'
    case 'gold':
      return 'bg-amber-500/15 text-amber-200 border-amber-400/50 backdrop-blur-md'
    case 'light':
    default:
      return 'bg-emerald-50 text-emerald-900 border-emerald-200'
  }
})

const iconClasses = computed(() => {
  switch (props.variant) {
    case 'dark':
    case 'gold':
      return 'text-amber-400'
    case 'light':
    default:
      return 'text-emerald-700'
  }
})
</script>

<template>
  <div
    class="inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold shadow-sm select-none"
    :class="containerClasses"
    data-testid="kemenag-badge"
  >
    <ShieldCheck class="w-4 h-4 shrink-0" :class="iconClasses" />
    <span v-if="compact">Berizin Resmi Kemenag RI (PPIU &amp; PIHK)</span>
    <span v-else class="flex flex-wrap items-center gap-1.5">
      <span>Izin Resmi Kemenag RI</span>
      <span class="opacity-60">•</span>
      <span class="font-semibold opacity-90">PPIU &amp; PIHK • 5 Pasti Umroh</span>
    </span>
  </div>
</template>

