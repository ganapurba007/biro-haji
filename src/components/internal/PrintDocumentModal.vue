<script setup>
import { computed } from 'vue'
import { Printer, X } from 'lucide-vue-next'
import { useInternalStore } from '@/stores/useInternalStore'
import { formatRupiah, formatDateId, terbilangRupiah } from '@/lib/formatters'

const props = defineProps({
  open: { type: Boolean, default: false },
  docType: { type: String, default: 'invoice' }, // 'invoice' | 'receipt' | 'itinerary'
  jamaah: { type: Object, default: null },
  payment: { type: Object, default: null },
  kloter: { type: Object, default: null }
})

const emit = defineEmits(['close'])

const store = useInternalStore()
const tenant = computed(() => store.tenant)

const financials = computed(() => {
  if (!props.jamaah) return null
  return store.getJamaahFinancials(props.jamaah)
})

const activeKloter = computed(() => {
  if (props.kloter) return props.kloter
  if (props.jamaah) return store.getKloterById(props.jamaah.kloterId)
  return null
})

const billedSouvenirs = computed(() => {
  if (!props.jamaah?.souvenirs) return []
  return props.jamaah.souvenirs
    .filter((s) => s.billedToInvoice)
    .map((s) => ({
      ...s,
      item: store.getSouvenirById(s.itemId)
    }))
    .filter((s) => s.item)
})

const invoiceNumber = computed(() => {
  if (!props.jamaah) return ''
  const prefix = tenant.value.invoicePrefix || 'DEMO'
  return `INV-${prefix}-${props.jamaah.bookingCode}`
})

function triggerPrint() {
  if (typeof window !== 'undefined') {
    window.print()
  }
}
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 bg-slate-950/70 flex items-start justify-center overflow-y-auto p-4 sm:p-6"
  >
    <div class="bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden print-only-container">
      <!-- Action Toolbar (Hidden on Print) -->
      <div class="no-print flex items-center justify-between px-6 py-4 bg-slate-900 text-white">
        <div>
          <p class="text-sm font-bold">
            {{
              docType === 'invoice'
                ? 'Pratinjau Cetak Invoice Tagihan'
                : docType === 'receipt'
                  ? 'Pratinjau Cetak Kuitansi Pembayaran'
                  : 'Pratinjau Cetak Itinerary Paket'
            }}
          </p>
          <p class="text-xs text-slate-300">Gunakan tombol Cetak / Save PDF untuk menyimpan dokumen.</p>
        </div>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
            @click="triggerPrint"
          >
            <Printer class="w-4 h-4" />
            <span>Cetak / Save PDF</span>
          </button>
          <button
            type="button"
            class="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
            aria-label="Tutup Pratinjau"
            @click="emit('close')"
          >
            <X class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Printable Area -->
      <div class="p-8 text-slate-900 text-sm">
        <!-- Kop Surat Tenant -->
        <div class="flex items-start justify-between border-b-2 border-slate-900 pb-4 mb-6">
          <div class="flex items-center gap-3.5">
            <div
              class="w-14 h-14 rounded-xl flex items-center justify-center text-white font-bold text-xl shrink-0"
              :style="{ backgroundColor: tenant.colors?.brand || '#047857' }"
            >
              {{ tenant.initials }}
            </div>
            <div>
              <h2 class="text-xl font-bold text-slate-900 uppercase tracking-tight">{{ tenant.name }}</h2>
              <p class="text-xs text-slate-600 font-medium">{{ tenant.ppiuNumber }} • {{ tenant.pihkNumber }}</p>
              <p class="text-xs text-slate-500 mt-0.5">{{ tenant.contact?.address }}</p>
              <p class="text-xs text-slate-500">WA: {{ tenant.contact?.whatsapp }} • Email: {{ tenant.contact?.email }}</p>
            </div>
          </div>
          <div class="text-right shrink-0">
            <span class="inline-block px-3 py-1 rounded-md bg-slate-900 text-white text-xs font-bold uppercase tracking-wider">
              {{ docType === 'invoice' ? 'INVOICE' : docType === 'receipt' ? 'KUITANSI' : 'ITINERARY' }}
            </span>
          </div>
        </div>

        <!-- 1. INVOICE CONTENT -->
        <template v-if="docType === 'invoice' && jamaah && financials">
          <div class="grid grid-cols-2 gap-6 mb-6 text-xs">
            <div class="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p class="font-bold text-slate-500 uppercase mb-1">Ditagihkan Kepada:</p>
              <p class="text-sm font-bold text-slate-900">{{ jamaah.fullName }}</p>
              <p class="text-slate-600">NIK: {{ jamaah.nik }}</p>
              <p class="text-slate-600">HP: {{ jamaah.phone }}</p>
              <p class="text-slate-600 mt-1">{{ jamaah.address }}</p>
            </div>
            <div class="bg-slate-50 p-4 rounded-xl border border-slate-200">
              <p class="font-bold text-slate-500 uppercase mb-1">Detail Tagihan:</p>
              <p><span class="text-slate-500">No. Invoice:</span> <strong class="text-slate-900">{{ invoiceNumber }}</strong></p>
              <p><span class="text-slate-500">Kode Booking:</span> <strong>{{ jamaah.bookingCode }}</strong></p>
              <p><span class="text-slate-500">Paket/Kloter:</span> <strong>{{ activeKloter?.name }}</strong></p>
              <p><span class="text-slate-500">Berangkat:</span> <strong>{{ formatDateId(activeKloter?.departureDate) }}</strong></p>
            </div>
          </div>

          <table class="w-full border-collapse mb-6 text-xs">
            <thead>
              <tr class="bg-slate-900 text-white">
                <th class="text-left p-2.5">Deskripsi Item</th>
                <th class="text-center p-2.5">Varian / Ket</th>
                <th class="text-right p-2.5">Nominal</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 border border-slate-200">
              <tr>
                <td class="p-2.5 font-medium">{{ activeKloter?.name }}</td>
                <td class="p-2.5 text-center">Kamar {{ jamaah.variant }}</td>
                <td class="p-2.5 text-right font-semibold">{{ formatRupiah(financials.packagePrice) }}</td>
              </tr>
              <tr v-for="sv in billedSouvenirs" :key="sv.itemId">
                <td class="p-2.5">Tambahan: {{ sv.item.name }}</td>
                <td class="p-2.5 text-center">{{ sv.item.category }}</td>
                <td class="p-2.5 text-right font-semibold">{{ formatRupiah(sv.item.unitPrice) }}</td>
              </tr>
            </tbody>
          </table>

          <div class="flex flex-col sm:flex-row justify-between gap-6 mb-6">
            <div class="flex-1 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
              <p class="font-bold text-slate-800 mb-1.5">Rekening Pembayaran Resmi:</p>
              <ul class="space-y-1 text-slate-600">
                <li v-for="b in tenant.bankAccounts" :key="b.accountNumber">
                  <strong>{{ b.bank }}</strong>: {{ b.accountNumber }} a.n. {{ b.accountName }}
                </li>
              </ul>
            </div>
            <div class="w-full sm:w-64 space-y-2 text-xs">
              <div class="flex justify-between">
                <span class="text-slate-500">Total Tagihan:</span>
                <span class="font-bold">{{ formatRupiah(financials.totalBill) }}</span>
              </div>
              <div class="flex justify-between">
                <span class="text-slate-500">Sudah Dibayar:</span>
                <span class="font-bold text-emerald-700">- {{ formatRupiah(financials.totalPaid) }}</span>
              </div>
              <div class="flex justify-between border-t border-slate-300 pt-2 text-sm">
                <span class="font-bold">Sisa Tagihan:</span>
                <span class="font-bold text-rose-700">{{ formatRupiah(financials.remainingBill) }}</span>
              </div>
              <div class="text-right">
                <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-200 text-slate-800">
                  Status: {{ financials.paymentStatus }}
                </span>
              </div>
            </div>
          </div>
        </template>

        <!-- 2. RECEIPT (KUITANSI) CONTENT -->
        <template v-else-if="docType === 'receipt' && jamaah && payment">
          <div class="border-2 border-slate-800 rounded-xl p-6 bg-slate-50/50 space-y-4">
            <div class="flex justify-between items-center border-b border-slate-300 pb-3">
              <div>
                <p class="text-xs text-slate-500">Nomor Kuitansi</p>
                <p class="text-base font-bold text-slate-900">{{ payment.receiptNumber }}</p>
              </div>
              <div class="text-right">
                <p class="text-xs text-slate-500">Tanggal Pembayaran</p>
                <p class="font-semibold">{{ formatDateId(payment.date) }}</p>
              </div>
            </div>

            <div class="grid grid-cols-3 gap-2 text-xs py-1">
              <span class="text-slate-500 font-medium">Telah Terima Dari</span>
              <span class="col-span-2 font-bold text-slate-900">: {{ jamaah.fullName }} ({{ jamaah.bookingCode }})</span>

              <span class="text-slate-500 font-medium">Uang Sejumlah</span>
              <span class="col-span-2 font-bold italic text-emerald-800">: {{ terbilangRupiah(payment.amount) }}</span>

              <span class="text-slate-500 font-medium">Untuk Pembayaran</span>
              <span class="col-span-2 font-semibold">: {{ payment.termName }} — {{ activeKloter?.name }} ({{ jamaah.variant }})</span>

              <span class="text-slate-500 font-medium">Metode & Bank</span>
              <span class="col-span-2">: {{ payment.method }} via {{ payment.bank }} (Ref: {{ payment.reference }})</span>
            </div>

            <div class="flex items-end justify-between pt-4 border-t border-slate-300">
              <div class="bg-slate-900 text-white px-5 py-3 rounded-xl">
                <p class="text-[10px] uppercase tracking-wider text-slate-300">Jumlah Diterima</p>
                <p class="text-xl font-bold">{{ formatRupiah(payment.amount) }}</p>
              </div>
              <div class="text-center text-xs">
                <p class="text-slate-500 mb-12">Petugas Penerima,</p>
                <p class="font-bold border-t border-slate-400 pt-1 px-4">{{ payment.recordedBy || 'Admin Keuangan' }}</p>
              </div>
            </div>
          </div>
        </template>

        <!-- 3. ITINERARY CONTENT -->
        <template v-else-if="docType === 'itinerary' && activeKloter">
          <div class="mb-5">
            <h3 class="text-lg font-bold text-slate-900">{{ activeKloter.name }}</h3>
            <p class="text-xs text-slate-500">Kode Kloter: {{ activeKloter.code }} • {{ activeKloter.programType }}</p>
          </div>

          <div class="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs mb-6">
            <div><span class="text-slate-500">Keberangkatan:</span> <strong>{{ formatDateId(activeKloter.departureDate) }} s.d. {{ formatDateId(activeKloter.returnDate) }}</strong></div>
            <div><span class="text-slate-500">Maskapai:</span> <strong>{{ activeKloter.airline }}</strong></div>
            <div><span class="text-slate-500">Hotel Makkah:</span> <strong>{{ activeKloter.hotelMakkah }}</strong></div>
            <div><span class="text-slate-500">Hotel Madinah:</span> <strong>{{ activeKloter.hotelMadinah }}</strong></div>
          </div>

          <div class="space-y-3">
            <div
              v-for="item in activeKloter.itinerary"
              :key="item.day"
              class="border border-slate-200 rounded-xl p-3.5 text-xs"
            >
              <div class="flex items-center justify-between mb-1">
                <span class="font-bold text-emerald-800">Hari ke-{{ item.day }}: {{ item.title }}</span>
                <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-medium">{{ item.location }}</span>
              </div>
              <p class="text-slate-600 leading-relaxed">{{ item.activities }}</p>
            </div>
          </div>
        </template>

        <div class="mt-8 pt-4 border-t border-slate-200 text-[11px] text-slate-400 flex justify-between">
          <span>Dicetak melalui Sistem Internal {{ tenant.name }}</span>
          <span>Tanggal cetak: {{ new Date().toLocaleDateString('id-ID') }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
