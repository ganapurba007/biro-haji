<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { Users, Plane, Wallet, FileWarning, ArrowRight, Activity } from 'lucide-vue-next'
import InternalLayout from '@/components/internal/InternalLayout.vue'
import { useInternalStore } from '@/stores/useInternalStore'
import { useAgency } from '@/composables/useAgency'
import { formatRupiah, formatDateId } from '@/lib/formatters'

const store = useInternalStore()
const { agencyLink } = useAgency()

const metrics = computed(() => store.dashboardMetrics)
const kloters = computed(() => store.kloterStats)
</script>

<template>
  <InternalLayout>
    <div class="space-y-6">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 class="text-2xl font-bold text-slate-900">Dashboard Operasional</h1>
          <p class="text-sm text-slate-500">
            Ringkasan jamaah aktif, sisa kuota kloter, tagihan, dan kelengkapan berkas.
          </p>
        </div>
        <RouterLink
          :to="agencyLink('/sistem/jamaah')"
          class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold transition-colors self-start"
        >
          <span>Kelola Data Jamaah</span>
          <ArrowRight class="w-4 h-4" />
        </RouterLink>
      </div>

      <!-- KPI Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-500">Total Jamaah Aktif</span>
            <div class="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
              <Users class="w-5 h-5" />
            </div>
          </div>
          <p class="text-2xl font-bold text-slate-900 mt-2">{{ metrics.totalJamaah }} Jamaah</p>
          <p class="text-xs text-slate-500 mt-1">
            {{ store.isAgent ? 'Terdaftar oleh cabang Anda' : 'Tersebar di 3 kloter aktif' }}
          </p>
        </div>

        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-500">Sisa Kuota Kloter Terdekat</span>
            <div class="w-9 h-9 rounded-xl bg-sky-50 text-sky-700 flex items-center justify-center">
              <Plane class="w-5 h-5" />
            </div>
          </div>
          <p class="text-2xl font-bold text-slate-900 mt-2">
            {{ metrics.nearestKloter ? `${metrics.nearestKloter.remainingSeats} Seat` : '-' }}
          </p>
          <p class="text-xs text-slate-500 mt-1 truncate">
            {{ metrics.nearestKloter?.name || 'Belum ada kloter' }}
          </p>
        </div>

        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-500">Total Sisa Tagihan</span>
            <div class="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center">
              <Wallet class="w-5 h-5" />
            </div>
          </div>
          <p class="text-2xl font-bold text-slate-900 mt-2">{{ formatRupiah(metrics.totalReceivables) }}</p>
          <p class="text-xs text-slate-500 mt-1">Akumulasi piutang belum lunas</p>
        </div>

        <div class="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
          <div class="flex items-center justify-between">
            <span class="text-xs font-semibold text-slate-500">Berkas Belum Lengkap</span>
            <div class="w-9 h-9 rounded-xl bg-rose-50 text-rose-700 flex items-center justify-center">
              <FileWarning class="w-5 h-5" />
            </div>
          </div>
          <p class="text-2xl font-bold text-slate-900 mt-2">{{ metrics.incompleteDocsCount }} Jamaah</p>
          <p class="text-xs text-slate-500 mt-1">Perlu verifikasi KTP/Paspor/Vaksin</p>
        </div>
      </div>

      <!-- Kloter Quota & Recent Activity -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Kuota Kloter -->
        <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-base font-bold text-slate-900">Kuota Kloter Real-Time</h2>
            <RouterLink :to="agencyLink('/sistem/kloter')" class="text-xs font-semibold text-emerald-700 hover:underline">
              Lihat Itinerary & Detail →
            </RouterLink>
          </div>
          <div class="space-y-4">
            <div
              v-for="k in kloters"
              :key="k.id"
              class="p-4 rounded-xl border border-slate-200 bg-slate-50/70"
            >
              <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div>
                  <span class="text-[11px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">{{ k.code }}</span>
                  <h3 class="text-sm font-bold text-slate-900 mt-1">{{ k.name }}</h3>
                </div>
                <span
                  class="text-xs font-bold px-2.5 py-1 rounded-full"
                  :class="{
                    'bg-emerald-100 text-emerald-800': k.quotaStatus === 'Tersedia',
                    'bg-amber-100 text-amber-800': k.quotaStatus === 'Hampir Penuh',
                    'bg-rose-100 text-rose-800': k.quotaStatus === 'Penuh'
                  }"
                >
                  {{ k.quotaStatus }} ({{ k.remainingSeats }}/{{ k.totalQuota }} seat)
                </span>
              </div>
              <div class="w-full bg-slate-200 h-2 rounded-full overflow-hidden mb-2">
                <div
                  class="h-full bg-emerald-600 rounded-full transition-all"
                  :style="{ width: `${Math.min(100, Math.round((k.filledSeats / k.totalQuota) * 100))}%` }"
                />
              </div>
              <div class="flex flex-wrap items-center justify-between text-xs text-slate-500 gap-2">
                <span>Berangkat: <strong>{{ formatDateId(k.departureDate) }}</strong></span>
                <span>Mulai dari: <strong class="text-slate-800">{{ formatRupiah(k.variants.Quad.price) }}</strong> (Quad)</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Aktivitas Terbaru -->
        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
          <div class="flex items-center gap-2 mb-4">
            <Activity class="w-4 h-4 text-emerald-700" />
            <h2 class="text-base font-bold text-slate-900">Aktivitas Terbaru</h2>
          </div>
          <div class="space-y-3">
            <div
              v-for="act in metrics.activities"
              :key="act.id"
              class="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs"
            >
              <div class="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                <span class="font-semibold text-emerald-700">{{ act.actor }}</span>
                <span>{{ act.time }}</span>
              </div>
              <p class="text-slate-700 leading-relaxed">{{ act.action }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </InternalLayout>
</template>
