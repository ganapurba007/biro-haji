import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { createInitialSeed, DOCUMENT_ITEMS } from '../data/seed'
import { getTenantConfig } from '../config/tenants'

function storageKey(slug) {
  return `sistem_umroh_${slug || 'default-biro'}`
}

function authStorageKey(slug) {
  return `sistem_umroh_auth_${slug || 'default-biro'}`
}

export const useInternalStore = defineStore('internal', () => {
  const activeTenantSlug = ref('default-biro')
  const state = ref(createInitialSeed('default-biro'))
  const currentUser = ref(null)

  const tenant = computed(() => getTenantConfig(activeTenantSlug.value))

  const isAuthenticated = computed(() => Boolean(currentUser.value))
  const isAdmin = computed(() => currentUser.value?.role === 'admin')
  const isStaff = computed(() => currentUser.value?.role === 'staff')
  const isAgent = computed(() => currentUser.value?.role === 'agent')

  function persist() {
    if (typeof window === 'undefined' || !window.localStorage) return
    try {
      window.localStorage.setItem(storageKey(activeTenantSlug.value), JSON.stringify(state.value))
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }

  function persistAuth() {
    if (typeof window === 'undefined' || !window.localStorage) return
    try {
      if (currentUser.value) {
        window.localStorage.setItem(authStorageKey(activeTenantSlug.value), JSON.stringify(currentUser.value))
      } else {
        window.localStorage.removeItem(authStorageKey(activeTenantSlug.value))
      }
    } catch {
      // Ignore storage errors
    }
  }

  function initTenant(slug) {
    const clean = (slug || 'default-biro').trim().toLowerCase()
    activeTenantSlug.value = clean

    if (typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(storageKey(clean))
      if (raw) {
        try {
          state.value = JSON.parse(raw)
        } catch {
          state.value = createInitialSeed(clean)
          persist()
        }
      } else {
        state.value = createInitialSeed(clean)
        persist()
      }

      const rawAuth = window.localStorage.getItem(authStorageKey(clean))
      if (rawAuth) {
        try {
          currentUser.value = JSON.parse(rawAuth)
        } catch {
          currentUser.value = null
        }
      } else {
        currentUser.value = null
      }
    } else {
      state.value = createInitialSeed(clean)
    }
  }

  function resetDemoData() {
    state.value = createInitialSeed(activeTenantSlug.value)
    persist()
  }

  function loginAs(role, agentId = null) {
    if (role === 'admin') {
      currentUser.value = {
        role: 'admin',
        name: 'Admin Pusat',
        title: 'Manajer Operasional & Keuangan',
        agentId: null
      }
    } else if (role === 'staff') {
      currentUser.value = {
        role: 'staff',
        name: 'Staf / CS Kantor',
        title: 'Customer Service & Administrasi',
        agentId: null
      }
    } else if (role === 'agent') {
      const targetAgent = state.value.agents.find((a) => a.id === agentId) || state.value.agents[0]
      currentUser.value = {
        role: 'agent',
        name: targetAgent.name,
        title: `Agen ${targetAgent.branch}`,
        agentId: targetAgent.id,
        branch: targetAgent.branch
      }
    }
    persistAuth()
  }

  function logout() {
    currentUser.value = null
    persistAuth()
  }

  function getKloterById(kloterId) {
    return state.value.kloters.find((k) => k.id === kloterId) || null
  }

  function getAgentName(agentId) {
    if (!agentId) return 'Kantor Pusat'
    const agent = state.value.agents.find((a) => a.id === agentId)
    return agent ? `${agent.branch} (${agent.name})` : 'Agen Cabang'
  }

  function getSouvenirById(itemId) {
    return state.value.souvenirCatalog.find((s) => s.id === itemId) || null
  }

  function getJamaahFinancials(jamaah) {
    const kloter = getKloterById(jamaah.kloterId)
    const variantObj = kloter?.variants?.[jamaah.variant]
    const packagePrice = variantObj?.price || 0

    const additionalSouvenirTotal = (jamaah.souvenirs || []).reduce((sum, s) => {
      if (!s.billedToInvoice) return sum
      const item = getSouvenirById(s.itemId)
      return sum + (item?.unitPrice || 0)
    }, 0)

    const totalBill = packagePrice + additionalSouvenirTotal
    const totalPaid = (jamaah.payments || []).reduce((sum, p) => sum + (Number(p.amount) || 0), 0)
    const remainingBill = Math.max(0, totalBill - totalPaid)

    let paymentStatus = 'Belum Bayar'
    if (totalBill > 0 && remainingBill === 0) {
      paymentStatus = 'Lunas'
    } else if (totalPaid > 0 && variantObj && totalPaid >= variantObj.dpAmount) {
      paymentStatus = totalPaid > variantObj.dpAmount ? 'Cicilan' : 'DP Masuk'
    } else if (totalPaid > 0) {
      paymentStatus = 'Cicilan'
    }

    const completedDocs = DOCUMENT_ITEMS.filter((d) => Boolean(jamaah.documents?.[d.key])).length
    const totalDocs = DOCUMENT_ITEMS.length

    return {
      packagePrice,
      additionalSouvenirTotal,
      totalBill,
      totalPaid,
      remainingBill,
      paymentStatus,
      docProgress: {
        completed: completedDocs,
        total: totalDocs,
        isComplete: completedDocs === totalDocs,
        label: `${completedDocs}/${totalDocs} Lengkap`
      }
    }
  }

  const visibleJamaah = computed(() => {
    if (isAgent.value && currentUser.value?.agentId) {
      return state.value.jamaah.filter((j) => j.agentId === currentUser.value.agentId)
    }
    return state.value.jamaah
  })

  const visibleRequests = computed(() => {
    if (isAgent.value && currentUser.value?.agentId) {
      return state.value.requests.filter((r) => r.agentId === currentUser.value.agentId)
    }
    return state.value.requests
  })

  const kloterStats = computed(() => {
    return state.value.kloters.map((k) => {
      const enrolled = state.value.jamaah.filter((j) => j.kloterId === k.id)
      const filledSeats = enrolled.length
      const remainingSeats = Math.max(0, k.totalQuota - filledSeats)
      let quotaStatus = 'Tersedia'
      if (remainingSeats === 0) {
        quotaStatus = 'Penuh'
      } else if (remainingSeats <= Math.max(5, Math.ceil(k.totalQuota * 0.2))) {
        quotaStatus = 'Hampir Penuh'
      }
      return {
        ...k,
        filledSeats,
        remainingSeats,
        quotaStatus
      }
    })
  })

  const dashboardMetrics = computed(() => {
    const list = visibleJamaah.value
    let totalReceivables = 0
    let incompleteDocsCount = 0

    for (const j of list) {
      const fin = getJamaahFinancials(j)
      totalReceivables += fin.remainingBill
      if (!fin.docProgress.isComplete) {
        incompleteDocsCount += 1
      }
    }

    const nearestKloter = [...kloterStats.value].sort((a, b) => a.departureDate.localeCompare(b.departureDate))[0] || null

    return {
      totalJamaah: list.length,
      nearestKloter,
      totalReceivables,
      incompleteDocsCount,
      pendingRequestsCount: visibleRequests.value.filter((r) => r.status === 'Baru' || r.status === 'Dihitung Biaya').length,
      activities: state.value.activities.slice(0, 6)
    }
  })

  function logActivity(action) {
    const now = new Date()
    const time = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`
    state.value.activities.unshift({
      id: `ACT-${Date.now()}`,
      time,
      actor: currentUser.value?.name || 'Sistem',
      action
    })
    if (state.value.activities.length > 20) {
      state.value.activities = state.value.activities.slice(0, 20)
    }
  }

  function addJamaah(payload) {
    const prefix = tenant.value.invoicePrefix || 'DEMO'
    const num = String(state.value.bookingCounter++).padStart(3, '0')
    const bookingCode = `${prefix}-2703-${num}`
    const agentId = isAgent.value ? currentUser.value.agentId : (payload.agentId || null)

    const newJamaah = {
      id: `JMH-${Date.now()}`,
      bookingCode,
      registeredAt: new Date().toISOString().slice(0, 10),
      agentId,
      ...payload,
      fullName: payload.fullName.toUpperCase(),
      fatherName: payload.fatherName.toUpperCase(),
      documents: payload.documents || {
        ktp: false,
        kk: false,
        paspor: Boolean(payload.passportNumber),
        bukuNikahAkte: false,
        pasFoto: false,
        vaksin: payload.meningitisVaccine === 'Sudah'
      },
      documentNotes: payload.documentNotes || '',
      payments: [],
      souvenirs: []
    }

    state.value.jamaah.unshift(newJamaah)
    const kloter = getKloterById(newJamaah.kloterId)
    logActivity(`Mendaftarkan jamaah baru ${newJamaah.fullName} (${newJamaah.variant}) ke ${kloter?.code || newJamaah.kloterId}.`)
    persist()
    return newJamaah
  }

  function updateJamaah(id, payload) {
    const idx = state.value.jamaah.findIndex((j) => j.id === id)
    if (idx === -1) return null
    state.value.jamaah[idx] = {
      ...state.value.jamaah[idx],
      ...payload,
      fullName: (payload.fullName || state.value.jamaah[idx].fullName).toUpperCase(),
      fatherName: (payload.fatherName || state.value.jamaah[idx].fatherName).toUpperCase()
    }
    logActivity(`Memperbarui data Siskopatuh jamaah ${state.value.jamaah[idx].fullName}.`)
    persist()
    return state.value.jamaah[idx]
  }

  function deleteJamaah(id) {
    const target = state.value.jamaah.find((j) => j.id === id)
    state.value.jamaah = state.value.jamaah.filter((j) => j.id !== id)
    if (target) {
      logActivity(`Menghapus data jamaah ${target.fullName}.`)
    }
    persist()
  }

  function updateJamaahDocuments(id, documents, documentNotes = '') {
    const target = state.value.jamaah.find((j) => j.id === id)
    if (!target) return null
    target.documents = { ...target.documents, ...documents }
    target.documentNotes = documentNotes
    logActivity(`Memperbarui checklist berkas ${target.fullName}.`)
    persist()
    return target
  }

  function recordPayment(jamaahId, paymentPayload) {
    const target = state.value.jamaah.find((j) => j.id === jamaahId)
    if (!target) return null

    const prefix = tenant.value.invoicePrefix || 'DEMO'
    const yyyymm = (paymentPayload.date || new Date().toISOString().slice(0, 10)).slice(0, 7).replace('-', '')
    const seq = String(state.value.receiptCounter++).padStart(3, '0')
    const receiptNumber = `KWT-${prefix}-${yyyymm}-${seq}`

    const newPayment = {
      id: `PAY-${Date.now()}`,
      receiptNumber,
      ...paymentPayload,
      amount: Number(paymentPayload.amount),
      recordedBy: currentUser.value?.name || 'Admin Pusat'
    }

    target.payments.push(newPayment)
    logActivity(`Mencatat pembayaran ${paymentPayload.termName} Rp ${Number(paymentPayload.amount).toLocaleString('id-ID')} untuk ${target.fullName}.`)
    persist()
    return newPayment
  }

  function updateSouvenirStatus(jamaahId, itemId, { status, billedToInvoice }) {
    const target = state.value.jamaah.find((j) => j.id === jamaahId)
    if (!target) return null
    if (!target.souvenirs) target.souvenirs = []

    const existing = target.souvenirs.find((s) => s.itemId === itemId)
    const deliveredAt = status === 'Diserahkan' ? new Date().toISOString().slice(0, 10) : null

    if (existing) {
      existing.status = status
      existing.deliveredAt = deliveredAt
      existing.billedToInvoice = Boolean(billedToInvoice)
    } else {
      target.souvenirs.push({
        itemId,
        status,
        deliveredAt,
        billedToInvoice: Boolean(billedToInvoice)
      })
    }

    const item = getSouvenirById(itemId)
    logActivity(`Update ${item?.name || itemId} untuk ${target.fullName}: ${status}.`)
    persist()
    return target
  }

  function addKloter(payload) {
    const newKloter = {
      id: `KLT-${Date.now()}`,
      ...payload,
      itinerary: payload.itinerary || [
        { day: 1, title: 'Keberangkatan Tanah Air → Tanah Suci', location: 'CGK - Madinah/Jeddah', activities: 'Berkumpul di bandara dan penerbangan menuju Tanah Suci.' },
        { day: payload.durationDays || 9, title: 'Kepulangan ke Tanah Air', location: 'Jeddah/Madinah - CGK', activities: 'Tawaf Wada dan penerbangan kembali ke Indonesia.' }
      ]
    }
    state.value.kloters.push(newKloter)
    logActivity(`Menambahkan kloter baru: ${newKloter.code} (${newKloter.name}).`)
    persist()
    return newKloter
  }

  function addRequest(payload) {
    const agentId = isAgent.value ? currentUser.value.agentId : (payload.agentId || null)
    const agentObj = state.value.agents.find((a) => a.id === agentId)
    const newReq = {
      id: `REQ-${String(state.value.requests.length + 1).padStart(3, '0')}`,
      createdAt: new Date().toISOString().slice(0, 10),
      agentId,
      agentName: agentObj ? agentObj.branch : 'Kantor Pusat',
      status: 'Baru',
      quotedPrice: '',
      adminNotes: '',
      ...payload
    }
    state.value.requests.unshift(newReq)
    logActivity(`Mengirim Request Jamaah baru: ${newReq.requesterName} (${newReq.paxCount} pax).`)
    persist()
    return newReq
  }

  function updateRequestStatus(id, { status, quotedPrice, adminNotes }) {
    const req = state.value.requests.find((r) => r.id === id)
    if (!req) return null
    req.status = status
    if (quotedPrice !== undefined) req.quotedPrice = quotedPrice
    if (adminNotes !== undefined) req.adminNotes = adminNotes
    logActivity(`Memperbarui status Request ${req.id} menjadi "${status}".`)
    persist()
    return req
  }

  function findJamaahByQuery(query) {
    const q = (query || '').trim().toLowerCase()
    if (!q) return null
    const digitsOnly = q.replace(/\D/g, '')

    return state.value.jamaah.find((j) => {
      if (j.bookingCode.toLowerCase() === q) return true
      if (j.nik === q) return true
      if (digitsOnly.length >= 8 && j.phone.replace(/\D/g, '').includes(digitsOnly)) return true
      return false
    }) || null
  }

  return {
    activeTenantSlug,
    state,
    tenant,
    currentUser,
    isAuthenticated,
    isAdmin,
    isStaff,
    isAgent,
    visibleJamaah,
    visibleRequests,
    kloterStats,
    dashboardMetrics,
    initTenant,
    resetDemoData,
    loginAs,
    logout,
    getKloterById,
    getAgentName,
    getSouvenirById,
    getJamaahFinancials,
    addJamaah,
    updateJamaah,
    deleteJamaah,
    updateJamaahDocuments,
    recordPayment,
    updateSouvenirStatus,
    addKloter,
    addRequest,
    updateRequestStatus,
    findJamaahByQuery
  }
})
