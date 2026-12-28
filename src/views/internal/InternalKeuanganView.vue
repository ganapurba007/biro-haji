<script setup>
import { ref, computed } from 'vue'
import { CreditCard, Printer, Receipt, Plus, X } from 'lucide-vue-next'
import InternalLayout from '@/components/internal/InternalLayout.vue'
import PrintDocumentModal from '@/components/internal/PrintDocumentModal.vue'
import { useInternalStore } from '@/stores/useInternalStore'
import { paymentSchema } from '@/lib/internalSchemas'
import { formatRupiah, formatDateId } from '@/lib/formatters'

const store = useInternalStore()
const searchQuery = ref('')

const paymentTarget = ref(null)
const paymentForm = ref({
  date: new Date().toISOString().slice(0, 10),
  termName: 'DP Pendaftaran',
  amount: 5000000,
  bank: 'BSI',
  method: 'Transfer Manual',
  reference: '',
  notes: ''
})
const paymentErrors = ref({})

const historyTarget = ref(null)

const printState = ref({
  open: false,
  docType: 'invoice',
  jamaah: null,
  payment: null
})

const rows = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return store.visibleJamaah
    .filter((j) => {
      if (!q) return true
      return j.fullName.toLowerCase().includes(q) || j.bookingCode.toLowerCase().includes(q)
    })
    .map((j) => ({
      jamaah: j,
      kloter: store.getKloterById(j.kloterId),
      fin: store.getJamaahFinancials(j)
    }))
})

function openPaymentModal(j) {
  paymentTarget.value = j
  const kloter = store.getKloterById(j.kloterId)
  const terms = kloter?.variants?.[j.variant]?.terms || []
  const firstTerm = terms[0]
  paymentForm.value = {
    date: new Date().toISOString().slice(0, 10),
    termName: firstTerm?.name || 'Cicilan',
    amount: firstTerm?.amount || 5000000,
    bank: 'BSI',
    method: 'Transfer Manual',
    reference: `TRF-${Date.now().toString().slice(-5)}`,
    notes: ''
  }
  paymentErrors.value = {}
}

function submitPayment() {
  if (!paymentTarget.value) return
  const parsed = paymentSchema.safeParse(paymentForm.value)
  if (!parsed.success) {
    const errs = {}
    for (const issue of parsed.error.issues) {
      const k = issue.path[0]
      if (!errs[k]) errs[k] = issue.message
    }
    paymentErrors.value = errs
    return
  }

  store.recordPayment(paymentTarget.value.id, parsed.data)
  paymentTarget.value = null
}

function openInvoice(j) {
  printState.value = {
    open: true,
    docType: 'invoice',
    jamaah: j,
    payment: null
  }
}

function openReceipt(j, p) {
  printState.value = {
    open: true,
    docType: 'receipt',
    jamaah: j,
    payment: p
  }
}
</script>

<template>
  <InternalLayout>
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 class="text-2xl font-bold text-slate-900">Keuangan, Termin & Invoice Otomatis</h1>
          <p class="text-sm text-slate-500">
            Catat transfer manual, pantau sisa tagihan per termin, dan cetak Invoice atau Kuitansi ber-kop surat.
          </p>
        </div>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Cari nama atau kode booking..."
          class="text-xs rounded-xl border border-slate-300 px-3.5 py-2 bg-white w-full sm:w-64"
        />
      </div>

      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-900 text-white">
                <th class="p-3.5 font-semibold">Jamaah</th>
                <th class="p-3.5 font-semibold">Paket & Kamar</th>
                <th class="p-3.5 font-semibold text-right">Total Tagihan</th>
                <th class="p-3.5 font-semibold text-right">Sudah Dibayar</th>
                <th class="p-3.5 font-semibold text-right">Sisa Tagihan</th>
                <th class="p-3.5 font-semibold text-center">Status</th>
                <th class="p-3.5 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              <tr v-for="r in rows" :key="r.jamaah.id" class="hover:bg-slate-50">
                <td class="p-3.5">
                  <span class="font-bold text-emerald-700 block">{{ r.jamaah.bookingCode }}</span>
                  <span class="font-bold text-slate-900">{{ r.jamaah.fullName }}</span>
                </td>
                <td class="p-3.5">
                  <span class="font-semibold text-slate-800 block">{{ r.kloter?.code }}</span>
                  <span class="text-[11px] text-slate-500">Varian {{ r.jamaah.variant }}</span>
                </td>
                <td class="p-3.5 text-right font-semibold text-slate-800">
                  {{ formatRupiah(r.fin.totalBill) }}
                  <span v-if="r.fin.additionalSouvenirTotal > 0" class="block text-[10px] text-amber-700">
                    (+{{ formatRupiah(r.fin.additionalSouvenirTotal) }} oleh-oleh)
                  </span>
                </td>
                <td class="p-3.5 text-right font-semibold text-emerald-700">
                  {{ formatRupiah(r.fin.totalPaid) }}
                </td>
                <td class="p-3.5 text-right font-bold text-rose-700">
                  {{ formatRupiah(r.fin.remainingBill) }}
                </td>
                <td class="p-3.5 text-center">
                  <span
                    class="inline-block px-2.5 py-0.5 rounded-full font-semibold"
                    :class="{
                      'bg-emerald-100 text-emerald-800': r.fin.paymentStatus === 'Lunas',
                      'bg-sky-100 text-sky-800': r.fin.paymentStatus === 'Cicilan',
                      'bg-amber-100 text-amber-800': r.fin.paymentStatus === 'DP Masuk',
                      'bg-rose-100 text-rose-800': r.fin.paymentStatus === 'Belum Bayar'
                    }"
                  >
                    {{ r.fin.paymentStatus }}
                  </span>
                </td>
                <td class="p-3.5 text-right whitespace-nowrap space-x-1.5">
                  <button
                    v-if="!store.isAgent && r.fin.remainingBill > 0"
                    type="button"
                    class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-semibold cursor-pointer"
                    @click="openPaymentModal(r.jamaah)"
                  >
                    <Plus class="w-3.5 h-3.5" />
                    <span>Bayar</span>
                  </button>
                  <button
                    type="button"
                    class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold cursor-pointer"
                    @click="historyTarget = r.jamaah"
                  >
                    <Receipt class="w-3.5 h-3.5" />
                    <span>Kuitansi ({{ r.jamaah.payments.length }})</span>
                  </button>
                  <button
                    type="button"
                    class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold cursor-pointer"
                    @click="openInvoice(r.jamaah)"
                  >
                    <Printer class="w-3.5 h-3.5" />
                    <span>Invoice</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Modal Catat Pembayaran -->
      <div v-if="paymentTarget" class="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 class="text-base font-bold text-slate-900">Catat Pembayaran Transfer</h3>
              <p class="text-xs text-slate-500">{{ paymentTarget.fullName }} ({{ paymentTarget.bookingCode }})</p>
            </div>
            <button type="button" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer" @click="paymentTarget = null">
              <X class="w-5 h-5" />
            </button>
          </div>

          <form class="space-y-3 text-xs" @submit.prevent="submitPayment">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold mb-1">Tanggal Transfer</label>
                <input v-model="paymentForm.date" type="date" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Termin Pembayaran</label>
                <input v-model="paymentForm.termName" class="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="DP / Termin 1 / Pelunasan" />
              </div>
            </div>
            <div>
              <label class="block font-semibold mb-1">Nominal (Rp)</label>
              <input v-model="paymentForm.amount" type="number" min="1000" class="w-full rounded-lg border border-slate-300 px-3 py-2 font-bold" />
              <p v-if="paymentErrors.amount" class="text-rose-600 mt-0.5">{{ paymentErrors.amount }}</p>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold mb-1">Bank Tujuan</label>
                <select v-model="paymentForm.bank" class="w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option>BSI</option>
                  <option>Mandiri</option>
                  <option>BCA Syariah</option>
                  <option>Tunai Kantor</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">No. Referensi Bukti</label>
                <input v-model="paymentForm.reference" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
                <p v-if="paymentErrors.reference" class="text-rose-600 mt-0.5">{{ paymentErrors.reference }}</p>
              </div>
            </div>
            <div>
              <label class="block font-semibold mb-1">Catatan</label>
              <input v-model="paymentForm.notes" class="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Opsional" />
            </div>
            <div class="pt-3 flex justify-end gap-2">
              <button type="button" class="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 cursor-pointer" @click="paymentTarget = null">Batal</button>
              <button type="submit" class="px-4 py-2 rounded-xl bg-emerald-700 text-white font-semibold cursor-pointer">
                Simpan & Terbitkan Kuitansi
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal Riwayat Pembayaran & Cetak Kuitansi -->
      <div v-if="historyTarget" class="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 class="text-base font-bold text-slate-900">Riwayat Pembayaran & Kuitansi</h3>
              <p class="text-xs text-slate-500">{{ historyTarget.fullName }} ({{ historyTarget.bookingCode }})</p>
            </div>
            <button type="button" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer" @click="historyTarget = null">
              <X class="w-5 h-5" />
            </button>
          </div>

          <div v-if="historyTarget.payments.length === 0" class="py-6 text-center text-xs text-slate-400">
            Belum ada riwayat pembayaran tercatat.
          </div>
          <div v-else class="space-y-2.5 max-h-80 overflow-y-auto">
            <div
              v-for="p in historyTarget.payments"
              :key="p.id"
              class="flex items-center justify-between p-3.5 rounded-xl border border-slate-200 bg-slate-50 text-xs"
            >
              <div>
                <p class="font-bold text-slate-900">{{ p.receiptNumber }} — {{ p.termName }}</p>
                <p class="text-slate-500">{{ formatDateId(p.date) }} • {{ p.bank }} ({{ p.reference }})</p>
              </div>
              <div class="flex items-center gap-3">
                <span class="font-bold text-emerald-700">{{ formatRupiah(p.amount) }}</span>
                <button
                  type="button"
                  class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-900 text-white font-semibold hover:bg-slate-800 cursor-pointer"
                  @click="openReceipt(historyTarget, p)"
                >
                  <Printer class="w-3.5 h-3.5" />
                  <span>Kuitansi</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <PrintDocumentModal
        :open="printState.open"
        :doc-type="printState.docType"
        :jamaah="printState.jamaah"
        :payment="printState.payment"
        @close="printState.open = false"
      />
    </div>
  </InternalLayout>
</template>
