<script setup>
import { ref, computed } from 'vue'
import { Download, Plus, Search, FileCheck, Edit2, Trash2, X } from 'lucide-vue-next'
import InternalLayout from '@/components/internal/InternalLayout.vue'
import { useInternalStore } from '@/stores/useInternalStore'
import { DOCUMENT_ITEMS } from '@/data/seed'
import { jamaahSchema } from '@/lib/internalSchemas'
import { exportSiskopatuhExcel } from '@/lib/siskopatuhExport'

const store = useInternalStore()

const searchQuery = ref('')
const filterKloter = ref('ALL')
const filterAgent = ref('ALL')

const showFormModal = ref(false)
const editingId = ref(null)
const formErrors = ref({})

const checklistTarget = ref(null)
const checklistDraft = ref({})
const checklistNotes = ref('')

const exportMessage = ref('')

function emptyForm() {
  return {
    fullName: '',
    nik: '',
    gender: 'L',
    birthPlace: '',
    birthDate: '',
    fatherName: '',
    phone: '',
    address: '',
    education: 'S1',
    occupation: '',
    passportNumber: '',
    passportIssueDate: '',
    passportExpiryDate: '',
    mahramStatus: 'Mandiri (Laki-laki)',
    meningitisVaccine: 'Belum',
    polioVaccine: 'Belum',
    uniformSize: 'L',
    kloterId: store.state.kloters[0]?.id || 'KLT-01',
    variant: 'Quad',
    agentId: store.isAgent ? store.currentUser?.agentId : ''
  }
}

const form = ref(emptyForm())

const filteredJamaah = computed(() => {
  const q = searchQuery.value.trim().toLowerCase()
  return store.visibleJamaah.filter((j) => {
    if (filterKloter.value !== 'ALL' && j.kloterId !== filterKloter.value) return false
    if (filterAgent.value !== 'ALL') {
      if (filterAgent.value === 'PUSAT' && j.agentId !== null) return false
      if (filterAgent.value !== 'PUSAT' && j.agentId !== filterAgent.value) return false
    }
    if (!q) return true
    return (
      j.fullName.toLowerCase().includes(q) ||
      j.nik.includes(q) ||
      j.bookingCode.toLowerCase().includes(q) ||
      j.phone.toLowerCase().includes(q) ||
      (j.passportNumber || '').toLowerCase().includes(q)
    )
  })
})

function openAddModal() {
  editingId.value = null
  form.value = emptyForm()
  formErrors.value = {}
  showFormModal.value = true
}

function openEditModal(j) {
  editingId.value = j.id
  form.value = {
    fullName: j.fullName,
    nik: j.nik,
    gender: j.gender,
    birthPlace: j.birthPlace,
    birthDate: j.birthDate,
    fatherName: j.fatherName,
    phone: j.phone,
    address: j.address,
    education: j.education,
    occupation: j.occupation,
    passportNumber: j.passportNumber || '',
    passportIssueDate: j.passportIssueDate || '',
    passportExpiryDate: j.passportExpiryDate || '',
    mahramStatus: j.mahramStatus,
    meningitisVaccine: j.meningitisVaccine,
    polioVaccine: j.polioVaccine,
    uniformSize: j.uniformSize,
    kloterId: j.kloterId,
    variant: j.variant,
    agentId: j.agentId || ''
  }
  formErrors.value = {}
  showFormModal.value = true
}

function submitJamaah() {
  const parsed = jamaahSchema.safeParse(form.value)
  if (!parsed.success) {
    const errs = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]
      if (!errs[key]) errs[key] = issue.message
    }
    formErrors.value = errs
    return
  }

  const payload = {
    ...parsed.data,
    agentId: form.value.agentId || null
  }

  if (editingId.value) {
    store.updateJamaah(editingId.value, payload)
  } else {
    store.addJamaah(payload)
  }
  showFormModal.value = false
}

function openChecklist(j) {
  checklistTarget.value = j
  checklistDraft.value = { ...j.documents }
  checklistNotes.value = j.documentNotes || ''
}

function saveChecklist() {
  if (!checklistTarget.value) return
  store.updateJamaahDocuments(checklistTarget.value.id, checklistDraft.value, checklistNotes.value)
  checklistTarget.value = null
}

function handleExportExcel() {
  const filename = exportSiskopatuhExcel(
    filteredJamaah.value,
    {
      getKloterById: store.getKloterById,
      getAgentName: store.getAgentName,
      getJamaahFinancials: store.getJamaahFinancials
    },
    store.activeTenantSlug
  )
  exportMessage.value = `File ${filename} berhasil diunduh!`
  setTimeout(() => {
    exportMessage.value = ''
  }, 3500)
}
</script>

<template>
  <InternalLayout>
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-slate-900">Data Jamaah & Berkas Siskopatuh</h1>
          <p class="text-sm text-slate-500">
            Kelola data lengkap standar Siskopatuh, checklist 6 berkas wajib, dan export Excel (.xlsx).
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-emerald-700 bg-white hover:bg-emerald-50 text-emerald-800 text-xs font-semibold cursor-pointer"
            @click="handleExportExcel"
          >
            <Download class="w-4 h-4" />
            <span>Export Excel Siskopatuh (.xlsx)</span>
          </button>
          <button
            type="button"
            class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
            @click="openAddModal"
          >
            <Plus class="w-4 h-4" />
            <span>Tambah Jamaah</span>
          </button>
        </div>
      </div>

      <div
        v-if="exportMessage"
        class="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-medium px-4 py-2.5 rounded-xl"
      >
        {{ exportMessage }}
      </div>

      <!-- Filters -->
      <div class="bg-white rounded-2xl border border-slate-200 p-4 flex flex-col md:flex-row gap-3">
        <div class="relative flex-1">
          <Search class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Cari nama, NIK, kode booking, paspor, atau No. HP..."
            class="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
        </div>
        <select
          v-model="filterKloter"
          class="text-xs rounded-xl border border-slate-300 px-3 py-2 bg-slate-50 text-slate-700"
        >
          <option value="ALL">Semua Kloter</option>
          <option v-for="k in store.state.kloters" :key="k.id" :value="k.id">
            {{ k.code }} — {{ k.name }}
          </option>
        </select>
        <select
          v-if="!store.isAgent"
          v-model="filterAgent"
          class="text-xs rounded-xl border border-slate-300 px-3 py-2 bg-slate-50 text-slate-700"
        >
          <option value="ALL">Semua Agen / Sumber</option>
          <option value="PUSAT">Kantor Pusat</option>
          <option v-for="ag in store.state.agents" :key="ag.id" :value="ag.id">
            {{ ag.branch }}
          </option>
        </select>
      </div>

      <!-- Jamaah Table -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-slate-900 text-white">
                <th class="p-3.5 font-semibold">Kode / Jamaah</th>
                <th class="p-3.5 font-semibold">NIK & Paspor</th>
                <th class="p-3.5 font-semibold">Kloter & Kamar</th>
                <th class="p-3.5 font-semibold">Vaksin & Seragam</th>
                <th class="p-3.5 font-semibold">Berkas</th>
                <th class="p-3.5 font-semibold">Pembayaran</th>
                <th class="p-3.5 font-semibold">Agen</th>
                <th class="p-3.5 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200">
              <tr v-if="filteredJamaah.length === 0">
                <td colspan="8" class="p-8 text-center text-slate-400">
                  Tidak ada data jamaah yang cocok dengan filter.
                </td>
              </tr>
              <tr v-for="j in filteredJamaah" :key="j.id" class="hover:bg-slate-50">
                <td class="p-3.5">
                  <span class="font-bold text-emerald-700 block">{{ j.bookingCode }}</span>
                  <span class="font-bold text-slate-900">{{ j.fullName }}</span>
                  <span class="block text-[11px] text-slate-500">{{ j.gender === 'L' ? 'Laki-Laki' : 'Perempuan' }} • Bin/Binti {{ j.fatherName }}</span>
                </td>
                <td class="p-3.5">
                  <span class="block font-mono text-[11px] text-slate-700">NIK: {{ j.nik }}</span>
                  <span class="block text-[11px] text-slate-500">Paspor: {{ j.passportNumber || 'Belum Ada' }}</span>
                </td>
                <td class="p-3.5">
                  <span class="font-semibold text-slate-800 block">{{ store.getKloterById(j.kloterId)?.code }}</span>
                  <span class="inline-block mt-0.5 px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                    {{ j.variant }}
                  </span>
                </td>
                <td class="p-3.5">
                  <span class="block text-[11px]">Meningitis: <strong>{{ j.meningitisVaccine }}</strong></span>
                  <span class="block text-[11px]">Polio: <strong>{{ j.polioVaccine }}</strong> • Uk. {{ j.uniformSize }}</span>
                </td>
                <td class="p-3.5">
                  <button
                    type="button"
                    class="inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-semibold cursor-pointer"
                    :class="
                      store.getJamaahFinancials(j).docProgress.isComplete
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-800'
                    "
                    @click="openChecklist(j)"
                  >
                    <FileCheck class="w-3.5 h-3.5" />
                    <span>{{ store.getJamaahFinancials(j).docProgress.label }}</span>
                  </button>
                </td>
                <td class="p-3.5">
                  <span
                    class="inline-block px-2.5 py-0.5 rounded-full font-semibold"
                    :class="{
                      'bg-emerald-100 text-emerald-800': store.getJamaahFinancials(j).paymentStatus === 'Lunas',
                      'bg-sky-100 text-sky-800': store.getJamaahFinancials(j).paymentStatus === 'Cicilan',
                      'bg-amber-100 text-amber-800': store.getJamaahFinancials(j).paymentStatus === 'DP Masuk',
                      'bg-rose-100 text-rose-800': store.getJamaahFinancials(j).paymentStatus === 'Belum Bayar'
                    }"
                  >
                    {{ store.getJamaahFinancials(j).paymentStatus }}
                  </span>
                </td>
                <td class="p-3.5 text-slate-600">
                  {{ store.getAgentName(j.agentId) }}
                </td>
                <td class="p-3.5 text-right whitespace-nowrap">
                  <button
                    type="button"
                    class="p-1.5 rounded-lg text-slate-600 hover:bg-slate-200 cursor-pointer"
                    title="Edit Data Siskopatuh"
                    @click="openEditModal(j)"
                  >
                    <Edit2 class="w-4 h-4" />
                  </button>
                  <button
                    v-if="store.isAdmin"
                    type="button"
                    class="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer ml-1"
                    title="Hapus Jamaah"
                    @click="store.deleteJamaah(j.id)"
                  >
                    <Trash2 class="w-4 h-4" />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Modal Form Jamaah Siskopatuh -->
      <div
        v-if="showFormModal"
        class="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
      >
        <div class="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
          <div class="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
            <h3 class="text-base font-bold">
              {{ editingId ? 'Edit Data Jamaah Siskopatuh' : 'Daftarkan Jamaah Baru (Standar Siskopatuh)' }}
            </h3>
            <button type="button" class="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 cursor-pointer" @click="showFormModal = false">
              <X class="w-4 h-4" />
            </button>
          </div>

          <form class="p-6 overflow-y-auto space-y-4 text-xs" @submit.prevent="submitJamaah">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block font-semibold mb-1">Nama Sesuai Paspor *</label>
                <input v-model="form.fullName" class="w-full rounded-lg border border-slate-300 px-3 py-2 uppercase" placeholder="AHMAD FAUZI" />
                <p v-if="formErrors.fullName" class="text-rose-600 mt-0.5">{{ formErrors.fullName }}</p>
              </div>
              <div>
                <label class="block font-semibold mb-1">NIK (16 Digit) *</label>
                <input v-model="form.nik" maxlength="16" class="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono" placeholder="3174011205780004" />
                <p v-if="formErrors.nik" class="text-rose-600 mt-0.5">{{ formErrors.nik }}</p>
              </div>

              <div>
                <label class="block font-semibold mb-1">Jenis Kelamin *</label>
                <select v-model="form.gender" class="w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option value="L">Laki-Laki</option>
                  <option value="P">Perempuan</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Nama Ayah Kandung *</label>
                <input v-model="form.fatherName" class="w-full rounded-lg border border-slate-300 px-3 py-2 uppercase" />
                <p v-if="formErrors.fatherName" class="text-rose-600 mt-0.5">{{ formErrors.fatherName }}</p>
              </div>

              <div>
                <label class="block font-semibold mb-1">Tempat Lahir *</label>
                <input v-model="form.birthPlace" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
                <p v-if="formErrors.birthPlace" class="text-rose-600 mt-0.5">{{ formErrors.birthPlace }}</p>
              </div>
              <div>
                <label class="block font-semibold mb-1">Tanggal Lahir *</label>
                <input v-model="form.birthDate" type="date" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
                <p v-if="formErrors.birthDate" class="text-rose-600 mt-0.5">{{ formErrors.birthDate }}</p>
              </div>

              <div>
                <label class="block font-semibold mb-1">No. HP / WhatsApp *</label>
                <input v-model="form.phone" class="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="0812-xxxx-xxxx" />
                <p v-if="formErrors.phone" class="text-rose-600 mt-0.5">{{ formErrors.phone }}</p>
              </div>
              <div>
                <label class="block font-semibold mb-1">Status Mahram *</label>
                <input v-model="form.mahramStatus" class="w-full rounded-lg border border-slate-300 px-3 py-2" placeholder="Mandiri / Suami / Istri" />
              </div>

              <div>
                <label class="block font-semibold mb-1">Pendidikan Terakhir *</label>
                <input v-model="form.education" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Pekerjaan *</label>
                <input v-model="form.occupation" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
                <p v-if="formErrors.occupation" class="text-rose-600 mt-0.5">{{ formErrors.occupation }}</p>
              </div>
            </div>

            <div>
              <label class="block font-semibold mb-1">Alamat Lengkap *</label>
              <textarea v-model="form.address" rows="2" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
              <p v-if="formErrors.address" class="text-rose-600 mt-0.5">{{ formErrors.address }}</p>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-slate-200 pt-4">
              <div>
                <label class="block font-semibold mb-1">No. Paspor</label>
                <input v-model="form.passportNumber" class="w-full rounded-lg border border-slate-300 px-3 py-2 uppercase" placeholder="Opsional jika belum ada" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Tgl Terbit Paspor</label>
                <input v-model="form.passportIssueDate" type="date" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
              </div>
              <div>
                <label class="block font-semibold mb-1">Tgl Expired Paspor</label>
                <input v-model="form.passportExpiryDate" type="date" class="w-full rounded-lg border border-slate-300 px-3 py-2" />
              </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-200 pt-4">
              <div>
                <label class="block font-semibold mb-1">Vaksin Meningitis</label>
                <select v-model="form.meningitisVaccine" class="w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option value="Sudah">Sudah</option>
                  <option value="Belum">Belum</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Vaksin Polio</label>
                <select v-model="form.polioVaccine" class="w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option value="Sudah">Sudah</option>
                  <option value="Belum">Belum</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Ukuran Seragam</label>
                <select v-model="form.uniformSize" class="w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option v-for="sz in ['S', 'M', 'L', 'XL', 'XXL']" :key="sz" :value="sz">{{ sz }}</option>
                </select>
              </div>
              <div>
                <label class="block font-semibold mb-1">Varian Kamar *</label>
                <select v-model="form.variant" class="w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option value="Quad">Quad (Sekamar 4)</option>
                  <option value="Triple">Triple (Sekamar 3)</option>
                  <option value="Double">Double (Sekamar 2)</option>
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label class="block font-semibold mb-1">Kloter Keberangkatan *</label>
                <select v-model="form.kloterId" class="w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option v-for="k in store.state.kloters" :key="k.id" :value="k.id">
                    {{ k.code }} — {{ k.name }}
                  </option>
                </select>
              </div>
              <div v-if="!store.isAgent">
                <label class="block font-semibold mb-1">Agen Penginput</label>
                <select v-model="form.agentId" class="w-full rounded-lg border border-slate-300 px-3 py-2">
                  <option value="">Kantor Pusat</option>
                  <option v-for="ag in store.state.agents" :key="ag.id" :value="ag.id">
                    {{ ag.branch }} ({{ ag.name }})
                  </option>
                </select>
              </div>
            </div>

            <div class="pt-4 border-t border-slate-200 flex justify-end gap-2">
              <button type="button" class="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 cursor-pointer" @click="showFormModal = false">
                Batal
              </button>
              <button type="submit" class="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-semibold cursor-pointer">
                {{ editingId ? 'Simpan Perubahan' : 'Daftarkan Jamaah' }}
              </button>
            </div>
          </form>
        </div>
      </div>

      <!-- Modal Checklist Berkas -->
      <div
        v-if="checklistTarget"
        class="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
      >
        <div class="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
          <div class="flex items-center justify-between mb-4">
            <div>
              <h3 class="text-base font-bold text-slate-900">Checklist Berkas Jamaah</h3>
              <p class="text-xs text-slate-500">{{ checklistTarget.fullName }} ({{ checklistTarget.bookingCode }})</p>
            </div>
            <button type="button" class="p-1 text-slate-400 hover:text-slate-700 cursor-pointer" @click="checklistTarget = null">
              <X class="w-5 h-5" />
            </button>
          </div>

          <div class="space-y-2.5 mb-4">
            <label
              v-for="doc in DOCUMENT_ITEMS"
              :key="doc.key"
              class="flex items-center gap-3 p-3 rounded-xl border border-slate-200 hover:bg-slate-50 cursor-pointer text-xs"
            >
              <input
                v-model="checklistDraft[doc.key]"
                type="checkbox"
                class="w-4 h-4 accent-emerald-700 rounded"
              />
              <span class="font-medium text-slate-800">{{ doc.label }}</span>
            </label>
          </div>

          <div class="mb-4 text-xs">
            <label class="block font-semibold text-slate-700 mb-1">Catatan Kekurangan Berkas</label>
            <textarea
              v-model="checklistNotes"
              rows="2"
              placeholder="Misal: Paspor sedang proses di Imigrasi..."
              class="w-full rounded-xl border border-slate-300 px-3 py-2"
            />
          </div>

          <div class="flex justify-end gap-2 text-xs">
            <button type="button" class="px-4 py-2 rounded-xl border border-slate-300 text-slate-600 cursor-pointer" @click="checklistTarget = null">
              Tutup
            </button>
            <button type="button" class="px-4 py-2 rounded-xl bg-emerald-700 text-white font-semibold cursor-pointer" @click="saveChecklist">
              Simpan Checklist
            </button>
          </div>
        </div>
      </div>
    </div>
  </InternalLayout>
</template>
