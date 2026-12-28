<script setup>
import { computed, ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { Shield, UserCheck, Users, ArrowRight, SearchCheck, Globe } from 'lucide-vue-next'
import { useInternalStore } from '@/stores/useInternalStore'
import { useAgency } from '@/composables/useAgency'
import { getFeaturedTenants } from '@/config/tenants'

const store = useInternalStore()
const { agencyLink } = useAgency()
const router = useRouter()

const selectedAgentId = ref(store.state.agents[0]?.id || 'AGN-BDG')
const tenant = computed(() => store.tenant)
const featuredTenants = computed(() => getFeaturedTenants())

function loginRole(role) {
  store.loginAs(role, role === 'agent' ? selectedAgentId.value : null)
  router.push(agencyLink('/sistem'))
}

function switchTenant(slug) {
  if (slug === 'default-biro') {
    router.push('/sistem/login')
  } else {
    router.push(`/${slug}/sistem/login`)
  }
}
</script>

<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 flex flex-col justify-center py-10 px-4 sm:px-6">
    <div class="max-w-4xl w-full mx-auto">
      <!-- Tenant Header Card -->
      <div class="text-center mb-8">
        <div
          class="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-white font-bold text-2xl shadow-lg mb-4"
          :style="{ backgroundColor: tenant.colors?.brand || '#047857' }"
        >
          {{ tenant.initials }}
        </div>
        <span class="inline-block text-xs font-semibold uppercase tracking-widest text-amber-400 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full mb-2">
          MVP Demo • Sistem Internal Manajemen Travel
        </span>
        <h1 class="text-2xl sm:text-3xl font-bold text-white">{{ tenant.name }}</h1>
        <p class="text-sm text-slate-300 mt-1">
          {{ tenant.ppiuNumber }} • {{ tenant.contact?.address }}
        </p>
      </div>

      <!-- 1-Click Role Login Cards -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
        <!-- Admin Pusat -->
        <div class="bg-white rounded-2xl p-6 shadow-xl border border-slate-200 flex flex-col justify-between">
          <div>
            <div class="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-4">
              <Shield class="w-6 h-6" />
            </div>
            <h2 class="text-lg font-bold text-slate-900">1. Admin Pusat</h2>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">
              Akses penuh ke seluruh kloter, data jamaah Siskopatuh, keuangan, verifikasi berkas, perlengkapan, itinerary, dan request jamaah.
            </p>
          </div>
          <button
            type="button"
            class="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            @click="loginRole('admin')"
          >
            <span>Masuk sebagai Admin</span>
            <ArrowRight class="w-4 h-4" />
          </button>
        </div>

        <!-- Staf / CS Kantor -->
        <div class="bg-white rounded-2xl p-6 shadow-xl border border-slate-200 flex flex-col justify-between">
          <div>
            <div class="w-11 h-11 rounded-xl bg-sky-100 text-sky-700 flex items-center justify-center mb-4">
              <UserCheck class="w-6 h-6" />
            </div>
            <h2 class="text-lg font-bold text-slate-900">2. Staf / CS Kantor</h2>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">
              Input & edit jamaah, update checklist berkas, catat cicilan transfer manual, cetak invoice & kuitansi, serta serah terima perlengkapan.
            </p>
          </div>
          <button
            type="button"
            class="mt-6 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-700 hover:bg-sky-800 text-white text-sm font-semibold transition-colors cursor-pointer"
            @click="loginRole('staff')"
          >
            <span>Masuk sebagai Staf CS</span>
            <ArrowRight class="w-4 h-4" />
          </button>
        </div>

        <!-- Agen Cabang -->
        <div class="bg-white rounded-2xl p-6 shadow-xl border border-slate-200 flex flex-col justify-between">
          <div>
            <div class="w-11 h-11 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-4">
              <Users class="w-6 h-6" />
            </div>
            <h2 class="text-lg font-bold text-slate-900">3. Agen Cabang</h2>
            <p class="text-xs text-slate-500 mt-1 leading-relaxed">
              Hanya melihat jamaah yang didaftarkan sendiri, cek kuota real-time, input jamaah baru, dan kirim Request Jamaah custom.
            </p>
            <div class="mt-3">
              <label for="agent-select" class="block text-[11px] font-semibold text-slate-600 mb-1">Pilih Cabang Agen:</label>
              <select
                id="agent-select"
                v-model="selectedAgentId"
                class="w-full text-xs rounded-lg border border-slate-300 px-2.5 py-2 bg-slate-50 text-slate-800"
              >
                <option v-for="ag in store.state.agents" :key="ag.id" :value="ag.id">
                  {{ ag.branch }} — {{ ag.name }}
                </option>
              </select>
            </div>
          </div>
          <button
            type="button"
            class="mt-4 w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            @click="loginRole('agent')"
          >
            <span>Masuk sebagai Agen</span>
            <ArrowRight class="w-4 h-4" />
          </button>
        </div>
      </div>

      <!-- Public Links & Quick Tenant Switcher -->
      <div class="bg-slate-800/70 backdrop-blur border border-slate-700 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="flex flex-wrap items-center gap-3">
          <RouterLink
            :to="agencyLink('/cek-status')"
            class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-500 text-slate-950 text-xs font-bold hover:bg-amber-400 transition-colors"
          >
            <SearchCheck class="w-4 h-4" />
            <span>Cek Status Jamaah (Publik)</span>
          </RouterLink>
          <RouterLink
            :to="agencyLink('/')"
            class="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-700 text-slate-200 text-xs font-semibold hover:bg-slate-600 transition-colors"
          >
            <Globe class="w-4 h-4" />
            <span>Website Company Profile</span>
          </RouterLink>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <span class="text-xs text-slate-400">Ganti Demo Biro:</span>
          <button
            v-for="t in featuredTenants"
            :key="t.slug"
            type="button"
            class="text-xs px-2.5 py-1 rounded-lg border transition-colors cursor-pointer"
            :class="
              t.slug === store.activeTenantSlug
                ? 'bg-emerald-600 border-emerald-500 text-white font-semibold'
                : 'bg-slate-900/60 border-slate-700 text-slate-300 hover:border-slate-500'
            "
            @click="switchTenant(t.slug)"
          >
            /{{ t.slug }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
