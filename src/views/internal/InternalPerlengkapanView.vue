<script setup>
import { ref, computed } from 'vue'
import { Package, CheckCircle2, Clock } from 'lucide-vue-next'
import InternalLayout from '@/components/internal/InternalLayout.vue'
import { useInternalStore } from '@/stores/useInternalStore'
import { formatRupiah } from '@/lib/formatters'

const store = useInternalStore()
const selectedJamaahId = ref(store.visibleJamaah[0]?.id || '')

const selectedJamaah = computed(() =>
  store.visibleJamaah.find((j) => j.id === selectedJamaahId.value) || store.visibleJamaah[0] || null
)

function getItemRecord(itemId) {
  if (!selectedJamaah.value?.souvenirs) return null
  return selectedJamaah.value.souvenirs.find((s) => s.itemId === itemId) || null
}

function toggleDelivery(item) {
  if (!selectedJamaah.value) return
  const rec = getItemRecord(item.id)
  const nextStatus = rec?.status === 'Diserahkan' ? 'Belum' : 'Diserahkan'
  store.updateSouvenirStatus(selectedJamaah.value.id, item.id, {
    status: nextStatus,
    billedToInvoice: Boolean(rec?.billedToInvoice)
  })
}

function toggleBilled(item) {
  if (!selectedJamaah.value) return
  const rec = getItemRecord(item.id)
  store.updateSouvenirStatus(selectedJamaah.value.id, item.id, {
    status: rec?.status || 'Belum',
    billedToInvoice: !rec?.billedToInvoice
  })
}
</script>

<template>
  <InternalLayout>
    <div class="space-y-6">
      <div>
        <h1 class="text-2xl font-bold text-slate-900">Oleh-Oleh & Perlengkapan Haji/Umroh</h1>
        <p class="text-sm text-slate-500">
          Kelola status serah-terima perlengkapan jamaah atau tambahkan oleh-oleh berbayar ke invoice jamaah.
        </p>
      </div>

      <!-- Select Jamaah -->
      <div class="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="flex-1">
          <label for="souvenir-jamaah" class="block text-xs font-bold text-slate-700 mb-1.5">
            Pilih Jamaah untuk Kelola Serah-Terima:
          </label>
          <select
            id="souvenir-jamaah"
            v-model="selectedJamaahId"
            class="w-full sm:max-w-md text-xs rounded-xl border border-slate-300 px-3.5 py-2.5 bg-slate-50 font-medium"
          >
            <option v-for="j in store.visibleJamaah" :key="j.id" :value="j.id">
              {{ j.bookingCode }} — {{ j.fullName }} ({{ j.variant }})
            </option>
          </select>
        </div>

        <div v-if="selectedJamaah" class="text-xs bg-emerald-50 border border-emerald-200 rounded-xl px-4 py-3">
          <p class="text-slate-500">Tambahan Tagihan Oleh-Oleh:</p>
          <p class="text-base font-bold text-emerald-800">
            {{ formatRupiah(store.getJamaahFinancials(selectedJamaah).additionalSouvenirTotal) }}
          </p>
        </div>
      </div>

      <!-- Catalog Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <div
          v-for="item in store.state.souvenirCatalog"
          :key="item.id"
          class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div class="flex items-start justify-between gap-2 mb-2">
              <span
                class="text-[11px] font-bold px-2.5 py-0.5 rounded-full"
                :class="item.category === 'Perlengkapan' ? 'bg-sky-100 text-sky-800' : 'bg-amber-100 text-amber-800'"
              >
                {{ item.category }}
              </span>
              <Package class="w-4 h-4 text-slate-400" />
            </div>
            <h2 class="text-sm font-bold text-slate-900">{{ item.name }}</h2>
            <p class="text-xs font-semibold text-emerald-700 mt-1">Harga Tambahan: {{ formatRupiah(item.unitPrice) }}</p>
          </div>

          <div v-if="selectedJamaah" class="mt-4 pt-4 border-t border-slate-100 space-y-2.5 text-xs">
            <div class="flex items-center justify-between">
              <span class="text-slate-500">Status Serah-Terima:</span>
              <button
                type="button"
                class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-semibold cursor-pointer"
                :class="
                  getItemRecord(item.id)?.status === 'Diserahkan'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                "
                @click="toggleDelivery(item)"
              >
                <CheckCircle2 v-if="getItemRecord(item.id)?.status === 'Diserahkan'" class="w-3.5 h-3.5" />
                <Clock v-else class="w-3.5 h-3.5" />
                <span>{{ getItemRecord(item.id)?.status === 'Diserahkan' ? 'Diserahkan' : 'Belum Diserahkan' }}</span>
              </button>
            </div>

            <label class="flex items-center gap-2 text-slate-700 cursor-pointer pt-1">
              <input
                type="checkbox"
                :checked="Boolean(getItemRecord(item.id)?.billedToInvoice)"
                class="w-4 h-4 accent-amber-600 rounded"
                @change="toggleBilled(item)"
              />
              <span>Masukkan sebagai item tambahan di Invoice</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  </InternalLayout>
</template>
