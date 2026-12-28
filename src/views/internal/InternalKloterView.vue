<script setup>
import { ref, computed } from 'vue'
import { Plane, Hotel, Calendar, Plus, FileText, Printer, X } from 'lucide-vue-next'
import InternalLayout from '@/components/internal/InternalLayout.vue'
import PrintDocumentModal from '@/components/internal/PrintDocumentModal.vue'
import { useInternalStore } from '@/stores/useInternalStore'
import { formatRupiah, formatDateId } from '@/lib/formatters'

const store = useInternalStore()
const kloters = computed(() => store.kloterStats)

const selectedItineraryKloter = ref(null)
const printKloter = ref(null)
const showAddModal = ref(false)

const newKloter = ref({
  code: '',
  name: '',
  programType: 'Umroh Reguler',
  departureDate: '',
  returnDate: '',
  durationDays: 9,
  airline: 'Saudia Airlines',
  flightRoute: 'CGK → MED | JED → CGK',
  hotelMakkah: '',
  hotelMadinah: '',
  totalQuota: 45,
  quadPrice: 29500000,
  triplePrice: 32000000,
  doublePrice: 35500000
})

function submitKloter() {
  if (!newKloter.value.code || !newKloter.value.name || !newKloter.value.departureDate) return
  store.addKloter({
    code: newKloter.value.code.toUpperCase(),
    name: newKloter.value.name,
    programType: newKloter.value.programType,
    departureDate: newKloter.value.departureDate,
    returnDate: newKloter.value.returnDate || newKloter.value.departureDate,
    durationDays: Number(newKloter.value.durationDays) || 9,
    airline: newKloter.value.airline,
    flightRoute: newKloter.value.flightRoute,
    hotelMakkah: newKloter.value.hotelMakkah || 'Hotel Bintang 5 Makkah',
    hotelMadinah: newKloter.value.hotelMadinah || 'Hotel Bintang 5 Madinah',
    totalQuota: Number(newKloter.value.totalQuota) || 40,
    status: 'Dibuka',
    variants: {
      Quad: {
        price: Number(newKloter.value.quadPrice),
        dpAmount: 5000000,
        terms: [
          { name: 'DP Pendaftaran', amount: 5000000, dueDaysBefore: 90 },
          { name: 'Pelunasan', amount: Number(newKloter.value.quadPrice) - 5000000, dueDaysBefore: 21 }
        ]
      },
      Triple: {
        price: Number(newKloter.value.triplePrice),
        dpAmount: 5000000,
        terms: [
          { name: 'DP Pendaftaran', amount: 5000000, dueDaysBefore: 90 },
          { name: 'Pelunasan', amount: Number(newKloter.value.triplePrice) - 5000000, dueDaysBefore: 21 }
        ]
      },
      Double: {
        price: Number(newKloter.value.doublePrice),
        dpAmount: 7000000,
        terms: [
          { name: 'DP Pendaftaran', amount: 7000000, dueDaysBefore: 90 },
          { name: 'Pelunasan', amount: Number(newKloter.value.doublePrice) - 7000000, dueDaysBefore: 21 }
        ]
      }
    }
  })
  showAddModal.value = false
}
</script>

<template>
  <InternalLayout>
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 class="text-2xl font-bold text-slate-900">Paket, Kloter & Kuota Real-Time</h1>
          <p class="text-sm text-slate-500">
            Pantau sisa seat per kloter, varian kamar Quad/Triple/Double, dan itinerary keberangkatan.
          </p>
        </div>
        <button
          v-if="store.isAdmin"
          type="button"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer self-start"
          @click="showAddModal = true"
        >
          <Plus class="w-4 h-4" />
          <span>Tambah Kloter Baru</span>
        </button>
      </div>

      <!-- Kloter Cards -->
      <div class="grid grid-cols-1 gap-6">
        <div
          v-for="k in kloters"
          :key="k.id"
          class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6"
        >
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4 mb-4">
            <div>
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                <span class="text-xs font-bold px-2.5 py-0.5 rounded bg-slate-900 text-white">{{ k.code }}</span>
                <span class="text-xs font-semibold px-2.5 py-0.5 rounded bg-emerald-50 text-emerald-700">{{ k.programType }}</span>
                <span
                  class="text-xs font-bold px-2.5 py-0.5 rounded-full"
                  :class="{
                    'bg-emerald-100 text-emerald-800': k.quotaStatus === 'Tersedia',
                    'bg-amber-100 text-amber-800': k.quotaStatus === 'Hampir Penuh',
                    'bg-rose-100 text-rose-800': k.quotaStatus === 'Penuh'
                  }"
                >
                  {{ k.quotaStatus }} • Sisa {{ k.remainingSeats }} / {{ k.totalQuota }} Seat
                </span>
              </div>
              <h2 class="text-lg font-bold text-slate-900">{{ k.name }}</h2>
            </div>

            <div class="flex flex-wrap items-center gap-2">
              <button
                type="button"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 cursor-pointer"
                @click="selectedItineraryKloter = k"
              >
                <FileText class="w-4 h-4 text-emerald-700" />
                <span>Lihat Itinerary ({{ k.itinerary?.length || 0 }} Hari)</span>
              </button>
              <button
                type="button"
                class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold cursor-pointer"
                @click="printKloter = k"
              >
                <Printer class="w-4 h-4" />
                <span>Cetak Itinerary</span>
              </button>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-slate-600 mb-5">
            <div class="flex items-start gap-2">
              <Calendar class="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p class="text-slate-400">Jadwal Berangkat</p>
                <p class="font-semibold text-slate-800">{{ formatDateId(k.departureDate) }} – {{ formatDateId(k.returnDate) }}</p>
              </div>
            </div>
            <div class="flex items-start gap-2">
              <Plane class="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p class="text-slate-400">Maskapai & Rute</p>
                <p class="font-semibold text-slate-800">{{ k.airline }}</p>
              </div>
            </div>
            <div class="flex items-start gap-2">
              <Hotel class="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p class="text-slate-400">Akomodasi Hotel</p>
                <p class="font-semibold text-slate-800">{{ k.hotelMakkah }} / {{ k.hotelMadinah }}</p>
              </div>
            </div>
          </div>

          <!-- Variant Pricing & Terms -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div
              v-for="vName in ['Quad', 'Triple', 'Double']"
              :key="vName"
              class="rounded-xl border border-slate-200 bg-slate-50 p-4"
            >
              <div class="flex items-center justify-between mb-1">
                <span class="text-xs font-bold uppercase tracking-wider text-slate-500">Kamar {{ vName }}</span>
                <span class="text-sm font-bold text-emerald-700">{{ formatRupiah(k.variants[vName].price) }}</span>
              </div>
              <p class="text-[11px] text-slate-500 mb-2">DP Minimal: {{ formatRupiah(k.variants[vName].dpAmount) }}</p>
              <div class="space-y-1 border-t border-slate-200 pt-2">
                <div
                  v-for="t in k.variants[vName].terms"
                  :key="t.name"
                  class="flex justify-between text-[11px] text-slate-600"
                >
                  <span>{{ t.name }}</span>
                  <span class="font-semibold">{{ formatRupiah(t.amount) }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Itinerary Viewer Modal -->
      <div
        v-if="selectedItineraryKloter"
        class="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
      >
        <div class="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col overflow-hidden shadow-2xl">
          <div class="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
            <div>
              <h3 class="text-base font-bold">{{ selectedItineraryKloter.name }}</h3>
              <p class="text-xs text-slate-300">{{ selectedItineraryKloter.code }} • Itinerary Perjalanan</p>
            </div>
            <button
              type="button"
              class="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 cursor-pointer"
              @click="selectedItineraryKloter = null"
            >
              <X class="w-4 h-4" />
            </button>
          </div>
          <div class="p-6 overflow-y-auto space-y-3">
            <div
              v-for="item in selectedItineraryKloter.itinerary"
              :key="item.day"
              class="p-3.5 rounded-xl border border-slate-200 bg-slate-50"
            >
              <div class="flex items-center justify-between mb-1">
                <span class="text-xs font-bold text-emerald-700">Hari {{ item.day }} — {{ item.title }}</span>
                <span class="text-[11px] bg-white px-2 py-0.5 rounded border border-slate-200 text-slate-600">{{ item.location }}</span>
              </div>
              <p class="text-xs text-slate-600 leading-relaxed">{{ item.activities }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Add Kloter Modal (Admin) -->
      <div
        v-if="showAddModal"
        class="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
      >
        <div class="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
          <div class="flex items-center justify-between mb-4">
            <h3 class="text-lg font-bold text-slate-900">Tambah Kloter Baru</h3>
            <button type="button" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer" @click="showAddModal = false">
              <X class="w-5 h-5" />
            </button>
          </div>
          <form class="space-y-3 text-xs" @submit.prevent="submitKloter">
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold mb-1">Kode Kloter</label>
                <input v-model="newKloter.code" required placeholder="KLT-DZL-1448" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Jenis Program</label>
                <select v-model="newKloter.programType" class="w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option>Umroh Reguler</option>
                  <option>Umroh Plus</option>
                  <option>Haji Khusus</option>
                </select>
              </div>
            </div>
            <div>
              <label class="block font-semibold mb-1">Nama Paket / Kloter</label>
              <input v-model="newKloter.name" required placeholder="Umroh Liburan Sekolah 9 Hari" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
            </div>
            <div class="grid grid-cols-3 gap-3">
              <div>
                <label class="block font-semibold mb-1">Tgl Berangkat</label>
                <input v-model="newKloter.departureDate" type="date" required class="w-full rounded-lg border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Tgl Pulang</label>
                <input v-model="newKloter.returnDate" type="date" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Kuota Seat</label>
                <input v-model="newKloter.totalQuota" type="number" min="1" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
              </div>
            </div>
            <div class="grid grid-cols-3 gap-3">
              <div>
                <label class="block font-semibold mb-1">Harga Quad</label>
                <input v-model="newKloter.quadPrice" type="number" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Harga Triple</label>
                <input v-model="newKloter.triplePrice" type="number" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Harga Double</label>
                <input v-model="newKloter.doublePrice" type="number" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
              </div>
            </div>
            <div class="pt-3 flex justify-end gap-2">
              <button type="button" class="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 cursor-pointer" @click="showAddModal = false">Batal</button>
              <button type="submit" class="px-4 py-2 rounded-xl bg-emerald-700 text-white font-semibold cursor-pointer">Simpan Kloter</button>
            </div>
          </form>
        </div>
      </div>

      <PrintDocumentModal
        :open="Boolean(printKloter)"
        doc-type="itinerary"
        :kloter="printKloter"
        @close="printKloter = null"
      />
    </div>
  </InternalLayout>
</template>
