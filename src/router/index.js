import { createRouter, createWebHistory } from 'vue-router'
import { useAgency } from '../composables/useAgency'
import { useInternalStore } from '../stores/useInternalStore'

const basePageRoutes = [
  {
    path: '',
    nameSuffix: 'home',
    component: () => import('../views/HomeView.vue'),
    title: 'Beranda | Biro Perjalanan Haji Khusus & Umroh Resmi',
    description: 'Penyelenggara perjalanan ibadah umroh dan haji khusus resmi terpercaya dengan kepastian 5 Pasti Umroh, hotel pelataran bintang 5, dan bimbingan ibadah sesuai sunnah.'
  },
  {
    path: 'tentang',
    nameSuffix: 'about',
    component: () => import('../views/AboutView.vue'),
    title: 'Tentang Kami | Profil, Visi, Misi & Legalitas Resmi',
    description: 'Mengenal profil amanah, visi misi khidmah jamaah, legalitas izin Kemenag RI, serta jajaran dewan pembimbing ibadah asatidz.'
  },
  {
    path: 'layanan',
    nameSuffix: 'services',
    component: () => import('../views/ServicesView.vue'),
    title: 'Layanan Ibadah | Umroh Reguler, Umroh Plus & Haji Khusus',
    description: 'Layanan ibadah komprehensif mulai dari Umroh Reguler, Umroh Plus Mancanegara, Haji Khusus Kuota Kemenag, Haji Furoda, hingga Badal Umroh & Haji.'
  },
  {
    path: 'proyek',
    nameSuffix: 'projects',
    component: () => import('../views/ProjectsView.vue'),
    title: 'Katalog Paket Ibadah | Jadwal & Fasilitas Keberangkatan',
    description: 'Eksplorasi pilihan paket perjalanan ibadah umroh dan haji khusus dengan fasilitas hotel pelataran dan maskapai penerbangan langsung tanpa transit.'
  },
  {
    path: 'proyek/:slug',
    nameSuffix: 'project-detail',
    component: () => import('../views/ProjectDetailView.vue'),
    title: 'Detail Paket Ibadah | Itinerary & Fasilitas Hotel',
    description: 'Informasi lengkap spesifikasi kamar, maskapai penerbangan, hotel Makkah-Madinah, dan jadwal keberangkatan.'
  },
  {
    path: 'kontak',
    nameSuffix: 'contact',
    component: () => import('../views/ContactView.vue'),
    title: 'Pendaftaran & Konsultasi Jamaah | Hubungi Kami',
    description: 'Konsultasikan rencana ibadah suci Anda bersama konsultan ibadah berpengalaman kami.'
  },
  {
    path: 'cek-status',
    nameSuffix: 'cek-status',
    component: () => import('../views/PublicCekStatusView.vue'),
    title: 'Cek Status Jamaah | Progres Berkas & Pembayaran',
    description: 'Cek status keberangkatan, kelengkapan berkas, dan riwayat pembayaran jamaah tanpa login.'
  }
]

const internalRoutes = [
  {
    path: 'sistem/login',
    nameSuffix: 'internal-login',
    component: () => import('../views/internal/InternalLoginView.vue'),
    title: 'Login Sistem Internal | Portal Manajemen Travel',
    isInternal: true,
    requiresAuth: false
  },
  {
    path: 'sistem',
    nameSuffix: 'internal-dashboard',
    component: () => import('../views/internal/InternalDashboardView.vue'),
    title: 'Dashboard Operasional | Sistem Internal Travel',
    isInternal: true,
    requiresAuth: true
  },
  {
    path: 'sistem/kloter',
    nameSuffix: 'internal-kloter',
    component: () => import('../views/internal/InternalKloterView.vue'),
    title: 'Kloter & Itinerary | Sistem Internal Travel',
    isInternal: true,
    requiresAuth: true
  },
  {
    path: 'sistem/jamaah',
    nameSuffix: 'internal-jamaah',
    component: () => import('../views/internal/InternalJamaahView.vue'),
    title: 'Data Jamaah Siskopatuh | Sistem Internal Travel',
    isInternal: true,
    requiresAuth: true
  },
  {
    path: 'sistem/keuangan',
    nameSuffix: 'internal-keuangan',
    component: () => import('../views/internal/InternalKeuanganView.vue'),
    title: 'Keuangan & Invoice | Sistem Internal Travel',
    isInternal: true,
    requiresAuth: true
  },
  {
    path: 'sistem/perlengkapan',
    nameSuffix: 'internal-perlengkapan',
    component: () => import('../views/internal/InternalPerlengkapanView.vue'),
    title: 'Oleh-Oleh & Perlengkapan | Sistem Internal Travel',
    isInternal: true,
    requiresAuth: true
  },
  {
    path: 'sistem/request',
    nameSuffix: 'internal-request',
    component: () => import('../views/internal/InternalRequestView.vue'),
    title: 'Request Jamaah | Sistem Internal Travel',
    isInternal: true,
    requiresAuth: true
  }
]

const routes = [
  // 1. Standard Root Routes (Default Demo Biro)
  ...basePageRoutes.map((r) => ({
    path: r.path ? `/${r.path}` : '/',
    name: r.nameSuffix,
    component: r.component,
    meta: {
      title: r.title,
      description: r.description
    }
  })),

  // 1b. Root Internal Routes
  ...internalRoutes.map((r) => ({
    path: `/${r.path}`,
    name: r.nameSuffix,
    component: r.component,
    meta: {
      title: r.title,
      isInternal: true,
      requiresAuth: r.requiresAuth
    }
  })),

  // 2. Dynamic Client Mockup Subpath Routes (e.g. /:agencySlug/...)
  ...basePageRoutes.map((r) => ({
    path: r.path ? `/:agencySlug/${r.path}` : '/:agencySlug',
    name: `agency-${r.nameSuffix}`,
    component: r.component,
    meta: {
      title: r.title,
      description: r.description
    }
  })),

  // 2b. Dynamic Tenant Internal Routes (e.g. /:agencySlug/sistem/...)
  ...internalRoutes.map((r) => ({
    path: `/:agencySlug/${r.path}`,
    name: `agency-${r.nameSuffix}`,
    component: r.component,
    meta: {
      title: r.title,
      isInternal: true,
      requiresAuth: r.requiresAuth
    }
  })),

  // 3. Catch-all 404 Route
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('../views/NotFoundView.vue'),
    meta: {
      title: '404 - Halaman Tidak Ditemukan',
      description: 'Halaman yang Anda tuju tidak ditemukan.'
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return { top: 0, behavior: 'smooth' }
  }
})

// Navigation Guard: Synchronize active agency state on route navigation
router.beforeEach((to, from, next) => {
  const { setAgency, agency } = useAgency()

  // 1. Extract from route param
  let slug = to.params.agencySlug

  // 2. Fallback to query param (?biro=... or ?client=... or ?mockup=...)
  if (!slug && (to.query.biro || to.query.client || to.query.mockup)) {
    slug = to.query.biro || to.query.client || to.query.mockup
  }

  const resolvedSlug = slug || 'default-biro'
  setAgency(resolvedSlug)

  // Synchronize internal store with active tenant
  const internalStore = useInternalStore()
  if (internalStore.activeTenantSlug !== resolvedSlug || !internalStore.state?.kloters?.length) {
    internalStore.initTenant(resolvedSlug)
  }

  // Auth guard for internal system routes
  if (to.meta?.requiresAuth && !internalStore.isAuthenticated) {
    const loginPath = resolvedSlug === 'default-biro' ? '/sistem/login' : `/${resolvedSlug}/sistem/login`
    return next(loginPath)
  }

  // Update document title and meta description
  const activeAgencyName = agency.value?.name || 'Demo Biro Umroh dan Haji'
  if (to.meta && to.meta.title) {
    document.title = `${to.meta.title} — ${activeAgencyName}`
  } else {
    document.title = activeAgencyName
  }

  const metaDescription = document.querySelector('meta[name="description"]')
  if (metaDescription && to.meta && to.meta.description) {
    metaDescription.setAttribute('content', to.meta.description)
  }

  next()
})

export default router
