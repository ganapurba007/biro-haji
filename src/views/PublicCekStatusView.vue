<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Search, CheckCircle2, XCircle, Plane, CreditCard, FileText, ArrowLeft } from 'lucide-vue-next'
import { useInternalStore } from '@/stores/useInternalStore'
import { useAgency } from '@/composables/useAgency'
import { DOCUMENT_ITEMS } from '@/data/seed'
import { formatRupiah, formatDateId } from '@/lib/formatters'

const store = useInternalStore()
const { agencyLink } = useAgency()

const query = ref('')
const hasSearched = ref(false)
const resultJamaah = ref(null)

const tenant = computed(() => store.tenant)
const sampleCodes = computed(() => store.state.jamaah.slice(0, 3).map((j) => j.bookingCode))

const resultKloter = computed(() => {
  if (!resultJamaah.value) return null
  return store.getKloterById(resultJamaah.value.kloterId)
})

const resultFinancials = computed(() => {
  if (!resultJamaah.value) return null
  return store.getJamaahFinancials(resultJamaah.value)
})

function handleSearch(customQuery) {
  if (typeof customQuery === 'string') {
    query.value = customQuery
  }
  hasSearched.value = true
  resultJamaah.value = store.findJamaahByQuery(query.value)
}
</script>

<template>
  <div class="bg-slate-50 min-h-[75vh] py-12 px-4 sm:px-6">
    <div class="max-w-3xl mx-auto">
      <div class="text-center mb-8">
        <span class="inline-block text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-3">
          Layanan Transparansi Jamaah • {{ tenant.shortName }}
        </span>
        <h1 class="text-2xl sm:text-3xl font-bold text-slate-900">Cek Status Keberangkatan & Pembayaran</h1>
        <p class="text-sm text-slate-600 mt-2">
          Masukkan <strong>Kode Booking</strong>, <strong>NIK (16 digit)</strong>, atau <strong>Nomor HP</strong> terdaftar tanpa perlu login.
        </p>
      </div>

      <!-- Search Box -->
      <form
        class="bg-white rounded-2xl shadow-md border border-slate-200 p-4 sm:p-5 flex flex-col sm:flex-row gap-3 mb-4"
        @submit.prevent="handleSearch()"
      >
        <div class="relative flex-1">
          <Search class="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            v-model="query"
            type="text"
            placeholder="Contoh: DEMO-2703-001 atau 3174011205780004"
            class="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
        <button
          type="submit"
          class="px-6 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors cursor-pointer"
        >
          Cek Status
        </button>
      </form>

      <!-- Sample Quick Fill -->
      <div class="flex flex-wrap items-center justify-center gap-2 text-xs text-slate-500 mb-8">
        <span>Coba kode demo:</span>
        <button
          v-for="code in sampleCodes"
          :key="code"
          type="button"
          class="px-2.5 py-1 rounded-lg bg-white border border-slate-300 hover:border-emerald-600 text-emerald-700 font-semibold cursor-pointer"
          @click="handleSearch(code)"
        >
          {{ code }}
        </button>
      </div>

      <!-- Not Found -->
      <div
        v-if="hasSearched && !resultJamaah"
        class="bg-white rounded-2xl border border-rose-200 p-8 text-center"
      >
        <p class="text-base font-bold text-slate-900">Data Jamaah Tidak Ditemukan</p>
        <p class="text-xs text-slate-500 mt-1">
          Pastikan Kode Booking, NIK, atau No. HP yang Anda masukkan sudah sesuai dengan data pendaftaran.
        </p>
      </div>

      <!-- Result Card -->
      <div v-if="resultJamaah && resultFinancials" class="space-y-5">
        <!-- Profile & Schedule -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div class="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
            <div>
              <span class="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                {{ resultJamaah.bookingCode }}
              </span>
              <h2 class="text-xl font-bold text-slate-900 mt-2">{{ resultJamaah.fullName }}</h2>
              <p class="text-xs text-slate-500">Kamar {{ resultJamaah.variant }} • Agen: {{ store.getAgentName(resultJamaah.agentId) }}</p>
            </div>
            <span
              class="text-xs font-bold px-3 py-1.5 rounded-full"
              :class="{
                'bg-emerald-100 text-emerald-800': resultFinancials.paymentStatus === 'Lunas',
                'bg-sky-100 text-sky-800': resultFinancials.paymentStatus === 'Cicilan',
                'bg-amber-100 text-amber-800': resultFinancials.paymentStatus === 'DP Masuk',
                'bg-rose-100 text-rose-800': resultFinancials.paymentStatus === 'Belum Bayar'
              }"
            >
              Status: {{ resultFinancials.paymentStatus }}
            </span>
          </div>

          <div v-if="resultKloter" class="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div class="flex items-start gap-2.5">
              <Plane class="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p class="text-slate-400">Paket & Jadwal Keberangkatan</p>
                <p class="font-bold text-slate-900">{{ resultKloter.name }}</p>
                <p class="text-slate-600 mt-0.5">{{ formatDateId(resultKloter.departureDate) }} – {{ formatDateId(resultKloter.returnDate) }}</p>
              </div>
            </div>
            <div>
              <p class="text-slate-400">Maskapai & Hotel</p>
              <p class="font-semibold text-slate-800">{{ resultKloter.airline }}</p>
              <p class="text-slate-600 mt-0.5">{{ resultKloter.hotelMakkah }}</p>
            </div>
          </div>
        </div>

        <!-- Financial Summary & History -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div class="flex items-center gap-2 mb-4">
            <CreditCard class="w-4 h-4 text-emerald-700" />
            <h3 class="text-base font-bold text-slate-900">Ringkasan Biaya & Riwayat Cicilan</h3>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5 text-xs">
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <span class="text-slate-500 block">Total Tagihan</span>
              <strong class="text-base text-slate-900">{{ formatRupiah(resultFinancials.totalBill) }}</strong>
            </div>
            <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
              <span class="text-emerald-700 block">Sudah Dibayar</span>
              <strong class="text-base text-emerald-800">{{ formatRupiah(resultFinancials.totalPaid) }}</strong>
            </div>
            <div class="p-3.5 rounded-xl bg-rose-50 border border-rose-200">
              <span class="text-rose-700 block">Sisa Tagihan</span>
              <strong class="text-base text-rose-800">{{ formatRupiah(resultFinancials.remainingBill) }}</strong>
            </div>
          </div>

          <div class="space-y-2 text-xs">
            <div
              v-for="p in resultJamaah.payments"
              :key="p.id"
              class="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-200"
            >
              <div>
                <p class="font-bold text-slate-900">{{ p.termName }} ({{ p.receiptNumber }})</p>
                <p class="text-slate-500">{{ formatDateId(p.date) }} • {{ p.bank }}</p>
              </div>
              <strong class="text-emerald-700">{{ formatRupiah(p.amount) }}</strong>
            </div>
          </div>
        </div>

        <!-- Document Progress -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-2">
              <FileText class="w-4 h-4 text-emerald-700" />
              <h3 class="text-base font-bold text-slate-900">Progres Kelengkapan Berkas</h3>
            </div>
            <span class="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
              {{ resultFinancials.docProgress.label }}
            </span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div
              v-for="doc in DOCUMENT_ITEMS"
              :key="doc.key"
              class="flex items-center gap-2.5 p-2.5 rounded-xl border"
              :class="resultJamaah.documents[doc.key] ? 'bg-emerald-50/70 border-emerald-200 text-emerald-900' : 'bg-slate-50 border-slate-200 text-slate-500'"
            >
              <CheckCircle2 v-if="resultJamaah.documents[doc.key]" class="w-4 h-4 text-emerald-600 shrink-0" />
              <XCircle v-else class="w-4 h-4 text-slate-400 shrink-0" />
              <span>{{ doc.label }}</span>
            </div>
          </div>
          <p v-if="resultJamaah.documentNotes" class="mt-3 text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3">
            Catatan Kantor: {{ resultJamaah.documentNotes }}
          </p>
        </div>
      </div>

      <div class="mt-8 text-center">
        <RouterLink
          :to="agencyLink('/sistem/login')"
          class="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
        >
          <ArrowLeft class="w-3.5 h-3.5" />
          <span>Masuk ke Portal Internal Travel</span>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
