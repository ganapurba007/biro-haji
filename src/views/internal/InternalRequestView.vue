<script setup>
import { ref, computed } from 'vue'
import { MessageSquarePlus, Plus, X } from 'lucide-vue-next'
import InternalLayout from '@/components/internal/InternalLayout.vue'
import { useInternalStore } from '@/stores/useInternalStore'
import { requestSchema } from '@/lib/internalSchemas'
import { formatDateId } from '@/lib/formatters'

const store = useInternalStore()
const requests = computed(() => store.visibleRequests)

const showModal = ref(false)
const formErrors = ref({})
const form = ref({
  requesterName: '',
  phone: '',
  requestedDeparture: '',
  paxCount: 5,
  packagePreference: '',
  specialNotes: ''
})

const editTarget = ref(null)
const editDraft = ref({
  status: 'Baru',
  quotedPrice: '',
  adminNotes: ''
})

function submitRequest() {
  const parsed = requestSchema.safeParse(form.value)
  if (!parsed.success) {
    const errs = {}
    for (const issue of parsed.error.issues) {
      const k = issue.path[0]
      if (!errs[k]) errs[k] = issue.message
    }
    formErrors.value = errs
    return
  }
  store.addRequest(parsed.data)
  showModal.value = false
  form.value = {
    requesterName: '',
    phone: '',
    requestedDeparture: '',
    paxCount: 5,
    packagePreference: '',
    specialNotes: ''
  }
  formErrors.value = {}
}

function openAdminEdit(req) {
  editTarget.value = req
  editDraft.value = {
    status: req.status,
    quotedPrice: req.quotedPrice || '',
    adminNotes: req.adminNotes || ''
  }
}

function saveAdminEdit() {
  if (!editTarget.value) return
  store.updateRequestStatus(editTarget.value.id, editDraft.value)
  editTarget.value = null
}
</script>

<template>
  <InternalLayout>
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 class="text-2xl font-bold text-slate-900">Request Jamaah (Di Luar Brosur)</h1>
          <p class="text-sm text-slate-500">
            Catat permintaan paket custom, rombongan keluarga/private, atau upgrade fasilitas hotel.
          </p>
        </div>
        <button
          type="button"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer self-start"
          @click="showModal = true"
        >
          <Plus class="w-4 h-4" />
          <span>Buat Request Baru</span>
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          v-for="req in requests"
          :key="req.id"
          class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between"
        >
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="text-xs font-bold text-slate-500">{{ req.id }} • {{ req.agentName }}</span>
              <span
                class="text-xs font-bold px-2.5 py-0.5 rounded-full"
                :class="{
                  'bg-sky-100 text-sky-800': req.status === 'Baru',
                  'bg-amber-100 text-amber-800': req.status === 'Dihitung Biaya',
                  'bg-emerald-100 text-emerald-800': req.status === 'Disetujui',
                  'bg-rose-100 text-rose-800': req.status === 'Batal'
                }"
              >
                {{ req.status }}
              </span>
            </div>
            <h2 class="text-base font-bold text-slate-900">{{ req.requesterName }}</h2>
            <p class="text-xs font-semibold text-emerald-700 mt-0.5">{{ req.packagePreference }}</p>
            <p class="text-xs text-slate-600 mt-2 leading-relaxed">{{ req.specialNotes }}</p>
          </div>

          <div class="mt-4 pt-3 border-t border-slate-100 text-xs space-y-1.5">
            <div class="flex justify-between text-slate-500">
              <span>Target Berangkat: <strong>{{ formatDateId(req.requestedDeparture) }}</strong></span>
              <span>Jumlah: <strong>{{ req.paxCount }} Pax</strong></span>
            </div>
            <div v-if="req.quotedPrice" class="text-emerald-800 font-semibold">
              Estimasi Biaya: {{ req.quotedPrice }}
            </div>
            <div v-if="req.adminNotes" class="bg-slate-50 p-2.5 rounded-lg text-slate-600 italic">
              Catatan Pusat: {{ req.adminNotes }}
            </div>
            <div v-if="store.isAdmin || store.isStaff" class="pt-2 text-right">
              <button
                type="button"
                class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-semibold cursor-pointer"
                @click="openAdminEdit(req)"
              >
                Update Status & Penawaran
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Modal Tambah Request -->
      <div v-if="showModal" class="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl">
          <div class="flex items-center justify-between mb-4">
            <div class="flex items-center gap-2">
              <MessageSquarePlus class="w-5 h-5 text-emerald-700" />
              <h3 class="text-base font-bold text-slate-900">Form Request Jamaah Custom</h3>
            </div>
            <button type="button" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer" @click="showModal = false">
              <X class="w-5 h-5" />
            </button>
          </div>

          <form class="space-y-3 text-xs" @submit.prevent="submitRequest">
            <div>
              <label class="block font-semibold mb-1">Nama Pemohon / Rombongan *</label>
              <input v-model="form.requesterName" class="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Keluarga Besar H. Ahmad..." />
              <p v-if="formErrors.requesterName" class="text-rose-600 mt-0.5">{{ formErrors.requesterName }}</p>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold mb-1">No. HP / WA *</label>
                <input v-model="form.phone" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
                <p v-if="formErrors.phone" class="text-rose-600 mt-0.5">{{ formErrors.phone }}</p>
              </div>
              <div>
                <label class="block font-semibold mb-1">Jumlah Pax *</label>
                <input v-model="form.paxCount" type="number" min="1" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block font-semibold mb-1">Perkiraan Tgl Berangkat *</label>
                <input v-model="form.requestedDeparture" type="date" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
                <p v-if="formErrors.requestedDeparture" class="text-rose-600 mt-0.5">{{ formErrors.requestedDeparture }}</p>
              </div>
              <div>
                <label class="block font-semibold mb-1">Preferensi Paket *</label>
                <input v-model="form.packagePreference" class="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Umroh Private 10 Hari" />
                <p v-if="formErrors.packagePreference" class="text-rose-600 mt-0.5">{{ formErrors.packagePreference }}</p>
              </div>
            </div>
            <div>
              <label class="block font-semibold mb-1">Kebutuhan Khusus / Catatan *</label>
              <textarea v-model="form.specialNotes" rows="3" class="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Detail hotel, kursi roda, muthawwif khusus, dll." />
              <p v-if="formErrors.specialNotes" class="text-rose-600 mt-0.5">{{ formErrors.specialNotes }}</p>
            </div>
            <div class="pt-3 flex justify-end gap-2">
              <button type="button" class="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 cursor-pointer" @click="showModal = false">Batal</button>
              <button type="submit" class="px-4 py-2 rounded-xl bg-emerald-700 text-white font-semibold cursor-pointer">Kirim Request</button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal Update Status Request (Admin/Staff) -->
      <div v-if="editTarget" class="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl text-xs space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-bold text-slate-900">Tindak Lanjut Request {{ editTarget.id }}</h3>
            <button type="button" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer" @click="editTarget = null">
              <X class="w-5 h-5" />
            </button>
          </div>
          <div>
            <label class="block font-semibold mb-1">Status Tindak Lanjut</label>
            <select v-model="editDraft.status" class="w-full rounded-lg border border-slate-300 px-3 py-2">
              <option value="Baru">Baru</option>
              <option value="Dihitung Biaya">Dihitung Biaya</option>
              <option value="Disetujui">Disetujui</option>
              <option value="Batal">Batal</option>
            </select>
          </div>
          <div>
            <label class="block font-semibold mb-1">Estimasi Harga / Penawaran</label>
            <input v-model="editDraft.quotedPrice" class="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Rp 42.000.000 / pax" />
          </div>
          <div>
            <label class="block font-semibold mb-1">Catatan Pusat</label>
            <textarea v-model="editDraft.adminNotes" rows="3" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
          </div>
          <div class="pt-2 flex justify-end gap-2">
            <button type="button" class="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 cursor-pointer" @click="editTarget = null">Batal</button>
            <button type="button" class="px-4 py-2 rounded-xl bg-emerald-700 text-white font-semibold cursor-pointer" @click="saveAdminEdit">Simpan</button>
          </div>
        </div>
      </div>
    </div>
  </InternalLayout>
</template>
