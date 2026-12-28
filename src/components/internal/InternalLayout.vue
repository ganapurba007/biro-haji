<script setup>
import { ref, computed } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import {
  LayoutDashboard,
  Plane,
  Users,
  CreditCard,
  Package,
  MessageSquarePlus,
  RotateCcw,
  LogOut,
  ExternalLink,
  SearchCheck,
  Menu,
  X,
  ShieldCheck
} from 'lucide-vue-next'
import { useInternalStore } from '@/stores/useInternalStore'
import { useAgency } from '@/composables/useAgency'

const store = useInternalStore()
const { agencyLink } = useAgency()
const route = useRoute()
const router = useRouter()

const mobileOpen = ref(false)
const resetNotice = ref(false)

const tenant = computed(() => store.tenant)
const user = computed(() => store.currentUser)

const navItems = computed(() => [
  { label: 'Dashboard', to: agencyLink('/sistem'), icon: LayoutDashboard, exact: true },
  { label: 'Kloter & Itinerary', to: agencyLink('/sistem/kloter'), icon: Plane },
  { label: 'Jamaah & Berkas', to: agencyLink('/sistem/jamaah'), icon: Users },
  { label: 'Keuangan & Invoice', to: agencyLink('/sistem/keuangan'), icon: CreditCard },
  { label: 'Oleh-Oleh & Perlengkapan', to: agencyLink('/sistem/perlengkapan'), icon: Package },
  { label: 'Request Jamaah', to: agencyLink('/sistem/request'), icon: MessageSquarePlus }
])

function isActive(item) {
  if (item.exact) {
    return route.path === item.to || route.path === `${item.to}/`
  }
  return route.path.startsWith(item.to)
}

function handleResetDemo() {
  store.resetDemoData()
  resetNotice.value = true
  setTimeout(() => {
    resetNotice.value = false
  }, 3000)
}

function handleLogout() {
  store.logout()
  router.push(agencyLink('/sistem/login'))
}
</script>

<template>
  <div class="min-h-screen bg-slate-100 flex flex-col lg:flex-row">
    <!-- Mobile Top Header -->
    <header class="no-print lg:hidden bg-slate-900 text-white px-4 py-3 flex items-center justify-between sticky top-0 z-40 shadow-md">
      <div class="flex items-center gap-2.5 min-w-0">
        <div
          class="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-sm text-white shrink-0"
          :style="{ backgroundColor: tenant.colors?.brand || '#047857' }"
        >
          {{ tenant.initials }}
        </div>
        <div class="min-w-0">
          <p class="text-sm font-bold truncate">{{ tenant.shortName }} Internal</p>
          <p class="text-[11px] text-slate-300 truncate">{{ user?.name }}</p>
        </div>
      </div>
      <button
        type="button"
        class="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200"
        aria-label="Toggle Menu Internal"
        @click="mobileOpen = !mobileOpen"
      >
        <X v-if="mobileOpen" class="w-5 h-5" />
        <Menu v-else class="w-5 h-5" />
      </button>
    </header>

    <!-- Mobile Backdrop -->
    <div
      v-if="mobileOpen"
      class="no-print fixed inset-0 bg-slate-950/60 z-40 lg:hidden"
      @click="mobileOpen = false"
    />

    <!-- Sidebar -->
    <aside
      :class="[
        'no-print fixed lg:sticky top-0 left-0 z-50 h-screen w-72 bg-slate-900 text-slate-100 flex flex-col shrink-0 transition-transform duration-200',
        mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      ]"
    >
      <!-- Tenant Brand Header -->
      <div class="p-5 border-b border-slate-800">
        <div class="flex items-center gap-3">
          <div
            class="w-11 h-11 rounded-xl flex items-center justify-center font-bold text-base text-white shadow-inner shrink-0"
            :style="{ backgroundColor: tenant.colors?.brand || '#047857' }"
          >
            {{ tenant.initials }}
          </div>
          <div class="min-w-0">
            <p class="text-sm font-bold text-white truncate">{{ tenant.name }}</p>
            <p class="text-xs text-amber-400 font-medium truncate">Sistem Internal Travel</p>
          </div>
        </div>
        <div class="mt-3 flex items-center gap-1.5 text-[11px] text-slate-400 bg-slate-800/70 px-2.5 py-1.5 rounded-lg">
          <ShieldCheck class="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span class="truncate">{{ tenant.ppiuNumber }}</span>
        </div>
      </div>

      <!-- Active Role Pill -->
      <div v-if="user" class="px-4 py-3 border-b border-slate-800 bg-slate-800/40">
        <p class="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Login Aktif</p>
        <p class="text-sm font-semibold text-white truncate mt-0.5">{{ user.name }}</p>
        <span
          class="inline-block mt-1 text-[11px] px-2 py-0.5 rounded-full font-medium"
          :class="{
            'bg-emerald-500/20 text-emerald-300': store.isAdmin,
            'bg-sky-500/20 text-sky-300': store.isStaff,
            'bg-amber-500/20 text-amber-300': store.isAgent
          }"
        >
          {{ user.title }}
        </span>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors"
          :class="
            isActive(item)
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-slate-300 hover:bg-slate-800 hover:text-white'
          "
          @click="mobileOpen = false"
        >
          <component :is="item.icon" class="w-4 h-4 shrink-0" />
          <span>{{ item.label }}</span>
        </RouterLink>

        <div class="pt-4 mt-4 border-t border-slate-800 space-y-1">
          <RouterLink
            :to="agencyLink('/cek-status')"
            class="flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
            @click="mobileOpen = false"
          >
            <SearchCheck class="w-4 h-4 text-amber-400 shrink-0" />
            <span>Halaman Cek Status Publik</span>
          </RouterLink>
          <RouterLink
            :to="agencyLink('/')"
            class="flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
            @click="mobileOpen = false"
          >
            <ExternalLink class="w-4 h-4 text-slate-400 shrink-0" />
            <span>Lihat Website Publik</span>
          </RouterLink>
        </div>
      </nav>

      <!-- Footer Actions -->
      <div class="p-3 border-t border-slate-800 space-y-2">
        <div
          v-if="resetNotice"
          class="text-xs text-emerald-300 bg-emerald-950/80 border border-emerald-700/50 rounded-lg px-3 py-2 text-center"
        >
          Data demo berhasil di-reset ke awal!
        </div>
        <button
          type="button"
          class="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-amber-500/15 text-amber-300 hover:bg-amber-500/25 border border-amber-500/30 transition-colors cursor-pointer"
          @click="handleResetDemo"
        >
          <RotateCcw class="w-3.5 h-3.5" />
          <span>Reset Data Demo</span>
        </button>
        <button
          type="button"
          class="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-300 hover:bg-rose-600/20 hover:text-rose-300 transition-colors cursor-pointer"
          @click="handleLogout"
        >
          <LogOut class="w-3.5 h-3.5" />
          <span>Ganti Role / Keluar</span>
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <div class="flex-1 min-w-0 flex flex-col">
      <!-- Top Bar Desktop -->
      <div class="no-print hidden lg:flex items-center justify-between bg-white border-b border-slate-200 px-6 py-3.5 sticky top-0 z-30">
        <div>
          <span class="text-xs font-medium text-slate-400">Tenant Aktif:</span>
          <span class="ml-1.5 text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">
            /{{ store.activeTenantSlug }}
          </span>
        </div>
        <div class="flex items-center gap-3">
          <span class="text-xs text-slate-500">
            Data tersimpan lokal di browser (<code class="text-[11px] bg-slate-100 px-1.5 py-0.5 rounded">localStorage</code>)
          </span>
          <button
            type="button"
            class="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 transition-colors cursor-pointer"
            @click="handleResetDemo"
          >
            <RotateCcw class="w-3.5 h-3.5" />
            <span>Reset Data Demo</span>
          </button>
        </div>
      </div>

      <main class="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
        <slot />
      </main>
    </div>
  </div>
</template>
