/**
 * seed.js — Realistic Indonesian seed data for Sistem Internal Manajemen Travel Umroh & Haji.
 * Provides 3 kloter departures (with Quad/Triple/Double variants, flexible terms, and full itineraries),
 * 3 regional branch agents, 14 jamaah with Siskopatuh fields, 6 souvenir/equipment items, and 3 custom requests.
 */

export const SOUVENIR_CATALOG = [
  { id: 'SUV-01', name: 'Koper Kabin 20" & Bagasi 24" Hardcase', category: 'Perlengkapan', unitPrice: 850000 },
  { id: 'SUV-02', name: 'Kain Ihram / Mukena Sutera Eksklusif', category: 'Perlengkapan', unitPrice: 350000 },
  { id: 'SUV-03', name: 'Tas Paspor, Selempang & Kain Batik Seragam', category: 'Perlengkapan', unitPrice: 275000 },
  { id: 'SUV-04', name: 'Buku Panduan Manasik, Doa Harian & ID Card', category: 'Perlengkapan', unitPrice: 125000 },
  { id: 'SUV-05', name: 'Air Zamzam Galon 5 Liter (Resmi Bandara)', category: 'Oleh-Oleh', unitPrice: 450000 },
  { id: 'SUV-06', name: 'Paket Oleh-Oleh Kurma Ajwa 1kg & Kacang Arab', category: 'Oleh-Oleh', unitPrice: 380000 }
]

export const DOCUMENT_ITEMS = [
  { key: 'ktp', label: 'Fotokopi / Scan KTP' },
  { key: 'kk', label: 'Kartu Keluarga (KK)' },
  { key: 'paspor', label: 'Paspor Asli (Min. 2 Kata & Masa Berlaku > 7 Bln)' },
  { key: 'bukuNikahAkte', label: 'Buku Nikah / Akta Lahir (Bukti Mahram)' },
  { key: 'pasFoto', label: 'Pas Foto 4x6 Background Putih (80% Wajah)' },
  { key: 'vaksin', label: 'Sertifikat Vaksin Meningitis & Polio (ICV)' }
]

export function createInitialSeed(tenantSlug = 'default-biro') {
  const prefix = (tenantSlug || 'DEMO').split(/[-_]+/)[0].toUpperCase().slice(0, 6)

  const agents = [
    {
      id: 'AGN-BDG',
      name: 'H. Ridwan Kamiluddin',
      branch: 'Cabang Bandung',
      city: 'Bandung',
      phone: '0812-2233-4455',
      email: 'bandung@agen-travel.id'
    },
    {
      id: 'AGN-SBY',
      name: 'Hj. Nurul Hidayah',
      branch: 'Cabang Surabaya',
      city: 'Surabaya',
      phone: '0813-3344-5566',
      email: 'surabaya@agen-travel.id'
    },
    {
      id: 'AGN-MLG',
      name: 'Ust. Ahmad Fauzi, Lc.',
      branch: 'Cabang Malang',
      city: 'Malang',
      phone: '0856-4455-6677',
      email: 'malang@agen-travel.id'
    }
  ]

  const kloters = [
    {
      id: 'KLT-01',
      code: 'KLT-SYW-1448A',
      name: 'Umroh Awal Syawal 1448H (9 Hari)',
      programType: 'Umroh Reguler',
      departureDate: '2027-03-18',
      returnDate: '2027-03-26',
      durationDays: 9,
      airline: 'Saudia Airlines (Direct CGK - MED)',
      flightRoute: 'CGK → MED | JED → CGK',
      hotelMakkah: 'Pullman Zamzam Makkah (Pelataran Masjidil Haram)',
      hotelMadinah: 'Anwar Al Madinah Mövenpick (Ring 1 Nabawi)',
      totalQuota: 45,
      status: 'Dibuka',
      variants: {
        Quad: {
          price: 29500000,
          dpAmount: 5000000,
          terms: [
            { name: 'DP Pendaftaran', amount: 5000000, dueDaysBefore: 90 },
            { name: 'Termin 1 (Visa & Tiket)', amount: 12500000, dueDaysBefore: 45 },
            { name: 'Pelunasan', amount: 12000000, dueDaysBefore: 21 }
          ]
        },
        Triple: {
          price: 32000000,
          dpAmount: 5000000,
          terms: [
            { name: 'DP Pendaftaran', amount: 5000000, dueDaysBefore: 90 },
            { name: 'Termin 1 (Visa & Tiket)', amount: 13500000, dueDaysBefore: 45 },
            { name: 'Pelunasan', amount: 13500000, dueDaysBefore: 21 }
          ]
        },
        Double: {
          price: 35500000,
          dpAmount: 7000000,
          terms: [
            { name: 'DP Pendaftaran', amount: 7000000, dueDaysBefore: 90 },
            { name: 'Termin 1 (Visa & Tiket)', amount: 14500000, dueDaysBefore: 45 },
            { name: 'Pelunasan', amount: 14000000, dueDaysBefore: 21 }
          ]
        }
      },
      itinerary: [
        { day: 1, title: 'Keberangkatan Jakarta → Madinah', location: 'CGK - Madinah', activities: 'Berkumpul di Terminal 3 Bandara Soekarno-Hatta 4 jam sebelum terbang. Pembagian paspor & boarding pass. Terbang langsung menuju Madinah, check-in hotel, istirahat.' },
        { day: 2, title: 'Ziarah Raudhah & Masjid Nabawi', location: 'Madinah', activities: 'Sholat Subuh berjamaah di Masjid Nabawi, sarapan, ziarah makam Rasulullah SAW dan para sahabat, serta masuk Raudhah sesuai jadwal Tasreh Nusuk.' },
        { day: 3, title: 'City Tour Madinah (Ziarah Luar)', location: 'Madinah', activities: 'Mengunjungi Masjid Quba (sholat sunnah 2 rakaat), Jabal Uhud, Masjid Qiblatain, dan Kebun Kurma.' },
        { day: 4, title: 'Madinah → Makkah (Miqat Bir Ali)', location: 'Madinah - Makkah', activities: 'Mandi sunnah ihram di hotel, menuju Masjid Dzulhulaifah (Bir Ali) untuk niat Umroh, perjalanan ke Makkah via bus eksekutif / Haramain Train, pelaksanaan Tawaf, Sai, dan Tahallul.' },
        { day: 5, title: 'Ibadah Mandiri & Kajian Manasik', location: 'Makkah', activities: 'Memperbanyak sholat wajib & sunnah di Masjidil Haram, thawaf sunnah, dan kajian tadabbur sirah bersama pembimbing.' },
        { day: 6, title: 'City Tour Makkah (Jabal Tsur & Arafah)', location: 'Makkah', activities: 'Ziarah ke Jabal Tsur, Padang Arafah, Jabal Rahmah, Muzdalifah, Mina, dan mengambil miqat Umroh kedua di Ji’ronah.' },
        { day: 7, title: 'Umroh Sunnah & Tawaf Wada Persiapan', location: 'Makkah', activities: 'Ibadah mandiri di Masjidil Haram, pemantapan doa, serta pengemasan koper bagasi.' },
        { day: 8, title: 'Tawaf Wada → Jeddah → Jakarta', location: 'Makkah - Jeddah', activities: 'Pelaksanaan Tawaf Wada, check-out hotel, menuju Bandara King Abdulaziz Jeddah, singgah di Corniche / Balad (tentatif), penerbangan kembali ke Tanah Air.' },
        { day: 9, title: 'Tiba di Bandara Soekarno-Hatta', location: 'Jakarta', activities: 'Tiba di Terminal 3 Soekarno-Hatta, pengambilan bagasi & Air Zamzam 5L, doa penutup dan kepulangan ke daerah masing-masing.' }
      ]
    },
    {
      id: 'KLT-02',
      code: 'KLT-THF-1448B',
      name: 'Umroh Plus Thaif & Kereta Cepat (12 Hari)',
      programType: 'Umroh Plus',
      departureDate: '2027-04-08',
      returnDate: '2027-04-19',
      durationDays: 12,
      airline: 'Garuda Indonesia (Direct CGK - JED)',
      flightRoute: 'CGK → JED | MED → CGK',
      hotelMakkah: 'Swissôtel Al Maqam Makkah (Direct Haram)',
      hotelMadinah: 'Pullman Zamzam Madinah',
      totalQuota: 35,
      status: 'Hampir Penuh',
      variants: {
        Quad: {
          price: 34500000,
          dpAmount: 6000000,
          terms: [
            { name: 'DP Pendaftaran', amount: 6000000, dueDaysBefore: 90 },
            { name: 'Termin 1', amount: 14500000, dueDaysBefore: 45 },
            { name: 'Pelunasan', amount: 14000000, dueDaysBefore: 21 }
          ]
        },
        Triple: {
          price: 37500000,
          dpAmount: 6000000,
          terms: [
            { name: 'DP Pendaftaran', amount: 6000000, dueDaysBefore: 90 },
            { name: 'Termin 1', amount: 16000000, dueDaysBefore: 45 },
            { name: 'Pelunasan', amount: 15500000, dueDaysBefore: 21 }
          ]
        },
        Double: {
          price: 41500000,
          dpAmount: 8000000,
          terms: [
            { name: 'DP Pendaftaran', amount: 8000000, dueDaysBefore: 90 },
            { name: 'Termin 1', amount: 17500000, dueDaysBefore: 45 },
            { name: 'Pelunasan', amount: 16000000, dueDaysBefore: 21 }
          ]
        }
      },
      itinerary: [
        { day: 1, title: 'Keberangkatan Jakarta → Jeddah → Makkah', location: 'CGK - Makkah', activities: 'Penerbangan Garuda Indonesia menuju Jeddah, miqat di atas pesawat (Yalamlam), tiba di Makkah langsung melaksanakan Umroh Pertama.' },
        { day: 2, title: 'Ibadah di Masjidil Haram', location: 'Makkah', activities: 'Istirahat, sholat 5 waktu di Masjidil Haram, kajian tematik Fiqih Umroh.' },
        { day: 3, title: 'City Tour Kota Thaif', location: 'Thaif', activities: 'Perjalanan ke pegunungan Thaif yang sejuk, mengunjungi Masjid Abdullah bin Abbas, Pabrik Penyulingan Mawar, dan Telefric Al Hada.' },
        { day: 4, title: 'City Tour Makkah & Miqat Ji’ronah', location: 'Makkah', activities: 'Ziarah Arafah, Mina, Jabal Rahmah, dan Umroh kedua dari Ji’ronah.' },
        { day: 5, title: 'Ibadah Mandiri & Dzikir Bersama', location: 'Makkah', activities: 'Fokus ibadah di pelataran Ka’bah.' },
        { day: 6, title: 'Tawaf Wada & Kereta Cepat Haramain → Madinah', location: 'Makkah - Madinah', activities: 'Pengalaman menaiki Kereta Cepat Haramain menuju Madinah dalam 2 jam 20 menit.' },
        { day: 7, title: 'Ziarah Masjid Nabawi & Raudhah', location: 'Madinah', activities: 'Sholat berjamaah di Nabawi dan kunjungan ke Raudhah.' },
        { day: 8, title: 'Ziarah Luar Madinah', location: 'Madinah', activities: 'Masjid Quba, Jabal Uhud, Percetakan Al-Qur’an Raja Fahd, Kebun Kurma.' },
        { day: 9, title: 'Museum Sirah Nabawiyah & Ibadah', location: 'Madinah', activities: 'Mengunjungi Museum As-Sirah An-Nabawiyah dan ibadah mandiri.' },
        { day: 10, title: 'Ibadah Hari Terakhir di Madinah', location: 'Madinah', activities: 'Sholat Jumat / ibadah di Masjid Nabawi dan salam perpisahan.' },
        { day: 11, title: 'Madinah → Bandara Amir Muhammad → Jakarta', location: 'Madinah - CGK', activities: 'Check-out hotel dan penerbangan pulang menuju Jakarta.' },
        { day: 12, title: 'Tiba di Jakarta', location: 'Jakarta', activities: 'Tiba di Soekarno-Hatta dengan selamat dan membawa oleh-oleh Zamzam.' }
      ]
    },
    {
      id: 'KLT-03',
      code: 'KLT-HK-1448C',
      name: 'Haji Khusus VIP & Paket Keluarga (14 Hari)',
      programType: 'Haji Khusus',
      departureDate: '2027-05-10',
      returnDate: '2027-05-23',
      durationDays: 14,
      airline: 'Saudia Airlines Business / Economy Class',
      flightRoute: 'CGK → JED | MED → CGK',
      hotelMakkah: 'Fairmont Makkah Clock Royal Tower (View Ka’bah)',
      hotelMadinah: 'The Oberoi Madinah (Pelataran Nabawi)',
      totalQuota: 20,
      status: 'Dibuka',
      variants: {
        Quad: {
          price: 145000000,
          dpAmount: 35000000,
          terms: [
            { name: 'DP Booking Seat', amount: 35000000, dueDaysBefore: 120 },
            { name: 'Termin 1 (Maktab VIP)', amount: 55000000, dueDaysBefore: 60 },
            { name: 'Pelunasan', amount: 55000000, dueDaysBefore: 30 }
          ]
        },
        Triple: {
          price: 160000000,
          dpAmount: 40000000,
          terms: [
            { name: 'DP Booking Seat', amount: 40000000, dueDaysBefore: 120 },
            { name: 'Termin 1 (Maktab VIP)', amount: 60000000, dueDaysBefore: 60 },
            { name: 'Pelunasan', amount: 60000000, dueDaysBefore: 30 }
          ]
        },
        Double: {
          price: 185000000,
          dpAmount: 50000000,
          terms: [
            { name: 'DP Booking Seat', amount: 50000000, dueDaysBefore: 120 },
            { name: 'Termin 1 (Maktab VIP)', amount: 67500000, dueDaysBefore: 60 },
            { name: 'Pelunasan', amount: 67500000, dueDaysBefore: 30 }
          ]
        }
      },
      itinerary: [
        { day: 1, title: 'Keberangkatan Jakarta → Jeddah → Makkah', location: 'CGK - Makkah', activities: 'Penerbangan langsung, proses fast-track imigrasi, dan check-in hotel Clock Tower.' },
        { day: 2, title: 'Umroh Qudum & Pemantapan Manasik', location: 'Makkah', activities: 'Pelaksanaan Tawaf Qudum dan pemantapan teknis Armuzna bersama pembimbing senior.' },
        { day: 3, title: 'Persiapan Tarwiyah (8 Dzulhijjah)', location: 'Makkah - Mina', activities: 'Berihram haji dari hotel dan menuju tenda Maktab VIP ber-AC di Mina.' },
        { day: 4, title: 'Wukuf di Padang Arafah (9 Dzulhijjah)', location: 'Arafah - Muzdalifah', activities: 'Khutbah Wukuf, dzikir, doa mustajab, lalu mabit di Muzdalifah.' },
        { day: 5, title: 'Lempar Jumrah Aqabah & Tahallul Awal', location: 'Mina - Makkah', activities: 'Lempar Jumrah Aqabah, penyembelihan hadyu/dam, tahallul, dan Tawaf Ifadhah.' },
        { day: 6, title: 'Hari Tasyrik di Mina', location: 'Mina', activities: 'Lempar Jumrah Ula, Wustha, Aqabah dan mabit di tenda VIP Mina.' },
        { day: 7, title: 'Nafar Tsani & Kembali ke Hotel Makkah', location: 'Makkah', activities: 'Penyelesaian lempar jumrah dan istirahat di hotel Clock Tower.' },
        { day: 8, title: 'Ibadah Mandiri di Masjidil Haram', location: 'Makkah', activities: 'Fokus ibadah dan tadabbur.' },
        { day: 9, title: 'Tawaf Wada & Haramain Train → Madinah', location: 'Makkah - Madinah', activities: 'Menuju Madinah dengan kereta cepat dan check-in hotel The Oberoi.' },
        { day: 10, title: 'Ziarah Raudhah & Masjid Nabawi', location: 'Madinah', activities: 'Masuk Raudhah VIP dan sholat berjamaah.' },
        { day: 11, title: 'City Tour Madinah', location: 'Madinah', activities: 'Ziarah Masjid Quba, Uhud, dan Kebun Kurma.' },
        { day: 12, title: 'Kajian Penutup & Muhasabah', location: 'Madinah', activities: 'Tausiyah menjaga kemabruran haji.' },
        { day: 13, title: 'Madinah → Jakarta', location: 'Madinah - CGK', activities: 'Penerbangan pulang dari Bandara Madinah.' },
        { day: 14, title: 'Tiba di Tanah Air', location: 'Jakarta', activities: 'Penyambutan jamaah dan penyerahan Air Zamzam.' }
      ]
    }
  ]

  const jamaah = [
    {
      id: 'JMH-001',
      bookingCode: `${prefix}-2703-001`,
      kloterId: 'KLT-01',
      variant: 'Double',
      agentId: null,
      registeredAt: '2026-11-10',
      fullName: 'HENDRA WIJAYA KUSUMA',
      nik: '3174011205780004',
      gender: 'L',
      birthPlace: 'Jakarta',
      birthDate: '1978-05-12',
      fatherName: 'SURYONO KUSUMA',
      phone: '0812-8800-1122',
      address: 'Jl. Kemang Timur No. 14, Jakarta Selatan',
      education: 'S1 Teknik',
      occupation: 'Wiraswasta',
      passportNumber: 'C4829104',
      passportIssueDate: '2024-02-15',
      passportExpiryDate: '2029-02-15',
      mahramStatus: 'Suami (Mahram Ny. Ratna)',
      meningitisVaccine: 'Sudah',
      polioVaccine: 'Sudah',
      uniformSize: 'L',
      documents: { ktp: true, kk: true, paspor: true, bukuNikahAkte: true, pasFoto: true, vaksin: true },
      documentNotes: 'Semua berkas lengkap terverifikasi.',
      payments: [
        { id: 'PAY-001', receiptNumber: `KWT-${prefix}-202611-001`, date: '2026-11-10', termName: 'DP Pendaftaran', amount: 7000000, bank: 'BSI', method: 'Transfer Manual', reference: 'TRF-BSI-99201', notes: 'DP Double', recordedBy: 'Admin Pusat' },
        { id: 'PAY-002', receiptNumber: `KWT-${prefix}-202612-002`, date: '2026-12-05', termName: 'Termin 1 (Visa & Tiket)', amount: 14500000, bank: 'BSI', method: 'Transfer Manual', reference: 'TRF-BSI-99412', notes: 'Termin 1', recordedBy: 'Staf CS' },
        { id: 'PAY-003', receiptNumber: `KWT-${prefix}-202612-003`, date: '2026-12-20', termName: 'Pelunasan', amount: 14000000, bank: 'Mandiri', method: 'Transfer Manual', reference: 'TRF-MDR-88310', notes: 'Lunas', recordedBy: 'Admin Pusat' }
      ],
      souvenirs: [
        { itemId: 'SUV-01', status: 'Diserahkan', deliveredAt: '2026-12-21', billedToInvoice: false },
        { itemId: 'SUV-02', status: 'Diserahkan', deliveredAt: '2026-12-21', billedToInvoice: false },
        { itemId: 'SUV-05', status: 'Belum', deliveredAt: null, billedToInvoice: true }
      ]
    },
    {
      id: 'JMH-002',
      bookingCode: `${prefix}-2703-002`,
      kloterId: 'KLT-01',
      variant: 'Double',
      agentId: null,
      registeredAt: '2026-11-10',
      fullName: 'RATNA DEWI SARI',
      nik: '3174015809810002',
      gender: 'P',
      birthPlace: 'Bandung',
      birthDate: '1981-09-18',
      fatherName: 'BAMBANG HERMANTO',
      phone: '0812-8800-1123',
      address: 'Jl. Kemang Timur No. 14, Jakarta Selatan',
      education: 'S1 Ekonomi',
      occupation: 'Ibu Rumah Tangga',
      passportNumber: 'C4829105',
      passportIssueDate: '2024-02-15',
      passportExpiryDate: '2029-02-15',
      mahramStatus: 'Istri (Mahram Tn. Hendra)',
      meningitisVaccine: 'Sudah',
      polioVaccine: 'Sudah',
      uniformSize: 'M',
      documents: { ktp: true, kk: true, paspor: true, bukuNikahAkte: true, pasFoto: true, vaksin: true },
      documentNotes: 'Lengkap.',
      payments: [
        { id: 'PAY-004', receiptNumber: `KWT-${prefix}-202611-004`, date: '2026-11-10', termName: 'DP Pendaftaran', amount: 7000000, bank: 'BSI', method: 'Transfer Manual', reference: 'TRF-BSI-99202', notes: 'DP Double', recordedBy: 'Admin Pusat' },
        { id: 'PAY-005', receiptNumber: `KWT-${prefix}-202612-005`, date: '2026-12-05', termName: 'Termin 1 (Visa & Tiket)', amount: 14500000, bank: 'BSI', method: 'Transfer Manual', reference: 'TRF-BSI-99413', notes: 'Termin 1', recordedBy: 'Staf CS' }
      ],
      souvenirs: [
        { itemId: 'SUV-01', status: 'Diserahkan', deliveredAt: '2026-12-21', billedToInvoice: false }
      ]
    },
    {
      id: 'JMH-003',
      bookingCode: `${prefix}-2703-003`,
      kloterId: 'KLT-01',
      variant: 'Quad',
      agentId: 'AGN-BDG',
      registeredAt: '2026-11-18',
      fullName: 'ASEP SAEPULLOH',
      nik: '3273021403750009',
      gender: 'L',
      birthPlace: 'Garut',
      birthDate: '1975-03-14',
      fatherName: 'OMAN ABDURRAHMAN',
      phone: '0813-2011-7788',
      address: 'Jl. Antapani Lama No. 27, Bandung',
      education: 'SMA',
      occupation: 'Pedagang',
      passportNumber: 'B9912340',
      passportIssueDate: '2023-08-10',
      passportExpiryDate: '2028-08-10',
      mahramStatus: 'Mandiri (Laki-laki)',
      meningitisVaccine: 'Sudah',
      polioVaccine: 'Belum',
      uniformSize: 'XL',
      documents: { ktp: true, kk: true, paspor: true, bukuNikahAkte: false, pasFoto: true, vaksin: false },
      documentNotes: 'Menunggu sertifikat vaksin polio & fotokopi buku nikah.',
      payments: [
        { id: 'PAY-006', receiptNumber: `KWT-${prefix}-202611-006`, date: '2026-11-18', termName: 'DP Pendaftaran', amount: 5000000, bank: 'Mandiri', method: 'Transfer Manual', reference: 'TRF-MDR-77101', notes: 'Via Agen Bandung', recordedBy: 'Agen Bandung' },
        { id: 'PAY-007', receiptNumber: `KWT-${prefix}-202612-007`, date: '2026-12-12', termName: 'Termin 1 (Visa & Tiket)', amount: 12500000, bank: 'Mandiri', method: 'Transfer Manual', reference: 'TRF-MDR-77890', notes: 'Cicilan 1', recordedBy: 'Staf CS' }
      ],
      souvenirs: []
    },
    {
      id: 'JMH-004',
      bookingCode: `${prefix}-2703-004`,
      kloterId: 'KLT-01',
      variant: 'Quad',
      agentId: 'AGN-BDG',
      registeredAt: '2026-11-19',
      fullName: 'AI SITI NURJANAH',
      nik: '3273026207800003',
      gender: 'P',
      birthPlace: 'Bandung',
      birthDate: '1980-07-22',
      fatherName: 'ENDANG SUTISNA',
      phone: '0813-2011-7789',
      address: 'Jl. Antapani Lama No. 27, Bandung',
      education: 'D3',
      occupation: 'Guru',
      passportNumber: '',
      passportIssueDate: '',
      passportExpiryDate: '',
      mahramStatus: 'Istri (Mahram Tn. Asep)',
      meningitisVaccine: 'Belum',
      polioVaccine: 'Belum',
      uniformSize: 'L',
      documents: { ktp: true, kk: true, paspor: false, bukuNikahAkte: true, pasFoto: false, vaksin: false },
      documentNotes: 'Paspor sedang proses di Imigrasi Bandung (jadwal foto 2 Jan).',
      payments: [
        { id: 'PAY-008', receiptNumber: `KWT-${prefix}-202611-008`, date: '2026-11-19', termName: 'DP Pendaftaran', amount: 5000000, bank: 'BSI', method: 'Transfer Manual', reference: 'TRF-BSI-55019', notes: 'DP via Agen Bandung', recordedBy: 'Agen Bandung' }
      ],
      souvenirs: []
    },
    {
      id: 'JMH-005',
      bookingCode: `${prefix}-2703-005`,
      kloterId: 'KLT-01',
      variant: 'Triple',
      agentId: 'AGN-SBY',
      registeredAt: '2026-11-22',
      fullName: 'MOCHAMAD RIZAL FAHMI',
      nik: '3578040511850001',
      gender: 'L',
      birthPlace: 'Surabaya',
      birthDate: '1985-11-05',
      fatherName: 'H. MUSTOFA',
      phone: '0812-3040-5060',
      address: 'Jl. Rungkut Asri Tengah No. 9, Surabaya',
      education: 'S1 Akuntansi',
      occupation: 'Karyawan Swasta',
      passportNumber: 'D1029384',
      passportIssueDate: '2025-01-10',
      passportExpiryDate: '2030-01-10',
      mahramStatus: 'Mandiri (Laki-laki)',
      meningitisVaccine: 'Sudah',
      polioVaccine: 'Sudah',
      uniformSize: 'L',
      documents: { ktp: true, kk: true, paspor: true, bukuNikahAkte: true, pasFoto: true, vaksin: true },
      documentNotes: 'Lengkap.',
      payments: [
        { id: 'PAY-009', receiptNumber: `KWT-${prefix}-202611-009`, date: '2026-11-22', termName: 'Pelunasan Sekaligus', amount: 32000000, bank: 'BCA Syariah', method: 'Transfer Manual', reference: 'TRF-BCAS-10029', notes: 'Lunas langsung', recordedBy: 'Admin Pusat' }
      ],
      souvenirs: [
        { itemId: 'SUV-01', status: 'Diserahkan', deliveredAt: '2026-12-10', billedToInvoice: false },
        { itemId: 'SUV-06', status: 'Diserahkan', deliveredAt: '2026-12-10', billedToInvoice: true }
      ]
    },
    {
      id: 'JMH-006',
      bookingCode: `${prefix}-2703-006`,
      kloterId: 'KLT-01',
      variant: 'Quad',
      agentId: 'AGN-MLG',
      registeredAt: '2026-11-25',
      fullName: 'SITI AMINAH ZAHRO',
      nik: '3573014908680007',
      gender: 'P',
      birthPlace: 'Malang',
      birthDate: '1968-08-09',
      fatherName: 'ABDUL MAJID',
      phone: '0857-5544-3322',
      address: 'Jl. Soekarno Hatta No. 81, Malang',
      education: 'SMA',
      occupation: 'Pensiunan',
      passportNumber: 'C7712093',
      passportIssueDate: '2024-06-20',
      passportExpiryDate: '2029-06-20',
      mahramStatus: 'Nisaa (Usia > 45 Thn)',
      meningitisVaccine: 'Sudah',
      polioVaccine: 'Sudah',
      uniformSize: 'M',
      documents: { ktp: true, kk: true, paspor: true, bukuNikahAkte: false, pasFoto: true, vaksin: true },
      documentNotes: 'Kurang fotokopi akte lahir / KK terbaru.',
      payments: [
        { id: 'PAY-010', receiptNumber: `KWT-${prefix}-202611-010`, date: '2026-11-25', termName: 'DP Pendaftaran', amount: 5000000, bank: 'BSI', method: 'Transfer Manual', reference: 'TRF-BSI-44210', notes: 'DP', recordedBy: 'Agen Malang' },
        { id: 'PAY-011', receiptNumber: `KWT-${prefix}-202612-011`, date: '2026-12-18', termName: 'Termin 1 (Visa & Tiket)', amount: 10000000, bank: 'BSI', method: 'Transfer Manual', reference: 'TRF-BSI-44901', notes: 'Cicilan bertahap', recordedBy: 'Staf CS' }
      ],
      souvenirs: []
    },
    {
      id: 'JMH-007',
      bookingCode: `${prefix}-2704-007`,
      kloterId: 'KLT-02',
      variant: 'Quad',
      agentId: null,
      registeredAt: '2026-12-01',
      fullName: 'BUDI SANTOSO PRATAMA',
      nik: '3175032104890011',
      gender: 'L',
      birthPlace: 'Semarang',
      birthDate: '1989-04-21',
      fatherName: 'SLAMET SANTOSO',
      phone: '0811-9009-8008',
      address: 'Jl. Rawamangun Muka No. 5, Jakarta Timur',
      education: 'S2 Manajemen',
      occupation: 'Manajer Operasional',
      passportNumber: 'D2093811',
      passportIssueDate: '2025-03-01',
      passportExpiryDate: '2030-03-01',
      mahramStatus: 'Mandiri (Laki-laki)',
      meningitisVaccine: 'Sudah',
      polioVaccine: 'Sudah',
      uniformSize: 'XL',
      documents: { ktp: true, kk: true, paspor: true, bukuNikahAkte: true, pasFoto: true, vaksin: true },
      documentNotes: 'Lengkap.',
      payments: [
        { id: 'PAY-012', receiptNumber: `KWT-${prefix}-202612-012`, date: '2026-12-01', termName: 'DP Pendaftaran', amount: 6000000, bank: 'Mandiri', method: 'Transfer Manual', reference: 'TRF-MDR-66120', notes: 'DP Plus Thaif', recordedBy: 'Admin Pusat' },
        { id: 'PAY-013', receiptNumber: `KWT-${prefix}-202612-013`, date: '2026-12-22', termName: 'Termin 1', amount: 14500000, bank: 'Mandiri', method: 'Transfer Manual', reference: 'TRF-MDR-66992', notes: 'Termin 1', recordedBy: 'Staf CS' }
      ],
      souvenirs: [
        { itemId: 'SUV-01', status: 'Belum', deliveredAt: null, billedToInvoice: false }
      ]
    },
    {
      id: 'JMH-008',
      bookingCode: `${prefix}-2704-008`,
      kloterId: 'KLT-02',
      variant: 'Triple',
      agentId: 'AGN-SBY',
      registeredAt: '2026-12-03',
      fullName: 'DEWI ANGGRAINI PUTRI',
      nik: '3578096401920005',
      gender: 'P',
      birthPlace: 'Sidoarjo',
      birthDate: '1992-01-24',
      fatherName: 'SUGENG RIYADI',
      phone: '0812-3456-9876',
      address: 'Perum Pondok Tjandra Indah, Sidoarjo',
      education: 'S1 Kedokteran',
      occupation: 'Dokter Umum',
      passportNumber: 'C8831029',
      passportIssueDate: '2024-09-12',
      passportExpiryDate: '2029-09-12',
      mahramStatus: 'Nisaa (Pendamping Keluarga)',
      meningitisVaccine: 'Sudah',
      polioVaccine: 'Sudah',
      uniformSize: 'S',
      documents: { ktp: true, kk: true, paspor: true, bukuNikahAkte: true, pasFoto: false, vaksin: true },
      documentNotes: 'Tinggal serahkan pas foto 4x6.',
      payments: [
        { id: 'PAY-014', receiptNumber: `KWT-${prefix}-202612-014`, date: '2026-12-03', termName: 'DP Pendaftaran', amount: 6000000, bank: 'BSI', method: 'Transfer Manual', reference: 'TRF-BSI-31004', notes: 'DP', recordedBy: 'Agen Surabaya' }
      ],
      souvenirs: []
    },
    {
      id: 'JMH-009',
      bookingCode: `${prefix}-2704-009`,
      kloterId: 'KLT-02',
      variant: 'Double',
      agentId: 'AGN-BDG',
      registeredAt: '2026-12-06',
      fullName: 'H. DEDI KURNIAWAN',
      nik: '3273081112650001',
      gender: 'L',
      birthPlace: 'Tasikmalaya',
      birthDate: '1965-12-11',
      fatherName: 'K.H. MAHMUDIN',
      phone: '0815-7000-4411',
      address: 'Jl. Setiabudi No. 112, Bandung',
      education: 'S1 Hukum',
      occupation: 'Notaris',
      passportNumber: 'B5541920',
      passportIssueDate: '2023-11-05',
      passportExpiryDate: '2028-11-05',
      mahramStatus: 'Suami (Mahram Ny. Yanti)',
      meningitisVaccine: 'Sudah',
      polioVaccine: 'Sudah',
      uniformSize: 'XL',
      documents: { ktp: true, kk: true, paspor: true, bukuNikahAkte: true, pasFoto: true, vaksin: true },
      documentNotes: 'Lengkap.',
      payments: [
        { id: 'PAY-015', receiptNumber: `KWT-${prefix}-202612-015`, date: '2026-12-06', termName: 'Pelunasan Sekaligus', amount: 41500000, bank: 'BCA Syariah', method: 'Transfer Manual', reference: 'TRF-BCAS-90122', notes: 'Lunas Double Thaif', recordedBy: 'Admin Pusat' }
      ],
      souvenirs: [
        { itemId: 'SUV-01', status: 'Diserahkan', deliveredAt: '2026-12-15', billedToInvoice: false },
        { itemId: 'SUV-05', status: 'Belum', deliveredAt: null, billedToInvoice: true }
      ]
    },
    {
      id: 'JMH-010',
      bookingCode: `${prefix}-2704-010`,
      kloterId: 'KLT-02',
      variant: 'Quad',
      agentId: 'AGN-MLG',
      registeredAt: '2026-12-08',
      fullName: 'MUHAMMAD IHSANUDDIN',
      nik: '3507180806950003',
      gender: 'L',
      birthPlace: 'Malang',
      birthDate: '1995-06-08',
      fatherName: 'SYAMSUL HUDA',
      phone: '0822-3100-9911',
      address: 'Jl. Ijen Nirwana Blok B2, Malang',
      education: 'S1 Informatika',
      occupation: 'Software Engineer',
      passportNumber: '',
      passportIssueDate: '',
      passportExpiryDate: '',
      mahramStatus: 'Mandiri (Laki-laki)',
      meningitisVaccine: 'Belum',
      polioVaccine: 'Belum',
      uniformSize: 'L',
      documents: { ktp: true, kk: true, paspor: false, bukuNikahAkte: false, pasFoto: true, vaksin: false },
      documentNotes: 'Belum ada paspor dan vaksin.',
      payments: [
        { id: 'PAY-016', receiptNumber: `KWT-${prefix}-202612-016`, date: '2026-12-08', termName: 'DP Pendaftaran', amount: 6000000, bank: 'BSI', method: 'Transfer Manual', reference: 'TRF-BSI-22819', notes: 'DP Awal', recordedBy: 'Agen Malang' }
      ],
      souvenirs: []
    },
    {
      id: 'JMH-011',
      bookingCode: `${prefix}-2705-011`,
      kloterId: 'KLT-03',
      variant: 'Double',
      agentId: null,
      registeredAt: '2026-10-20',
      fullName: 'IR. BAMBANG SUDJATMIKO',
      nik: '3171021902620008',
      gender: 'L',
      birthPlace: 'Yogyakarta',
      birthDate: '1962-02-19',
      fatherName: 'R. SUDJATMIKO',
      phone: '0811-1234-5566',
      address: 'Jl. Menteng Raya No. 48, Jakarta Pusat',
      education: 'S2 Teknik Sipil',
      occupation: 'Direktur Perusahaan',
      passportNumber: 'C1122334',
      passportIssueDate: '2024-04-01',
      passportExpiryDate: '2029-04-01',
      mahramStatus: 'Suami (Mahram Ny. Kusuma)',
      meningitisVaccine: 'Sudah',
      polioVaccine: 'Sudah',
      uniformSize: 'XL',
      documents: { ktp: true, kk: true, paspor: true, bukuNikahAkte: true, pasFoto: true, vaksin: true },
      documentNotes: 'Berkas Haji Khusus VIP lengkap.',
      payments: [
        { id: 'PAY-017', receiptNumber: `KWT-${prefix}-202610-017`, date: '2026-10-20', termName: 'DP Booking Seat', amount: 50000000, bank: 'Mandiri', method: 'Transfer Manual', reference: 'TRF-MDR-11001', notes: 'DP Haji VIP', recordedBy: 'Admin Pusat' },
        { id: 'PAY-018', receiptNumber: `KWT-${prefix}-202611-018`, date: '2026-11-28', termName: 'Termin 1 (Maktab VIP)', amount: 67500000, bank: 'Mandiri', method: 'Transfer Manual', reference: 'TRF-MDR-11552', notes: 'Termin 1', recordedBy: 'Admin Pusat' }
      ],
      souvenirs: [
        { itemId: 'SUV-01', status: 'Diserahkan', deliveredAt: '2026-12-01', billedToInvoice: false }
      ]
    },
    {
      id: 'JMH-012',
      bookingCode: `${prefix}-2705-012`,
      kloterId: 'KLT-03',
      variant: 'Double',
      agentId: null,
      registeredAt: '2026-10-20',
      fullName: 'DRA. KUSUMA WARDHANI',
      nik: '3171025507660004',
      gender: 'P',
      birthPlace: 'Solo',
      birthDate: '1966-07-05',
      fatherName: 'HARTOYO',
      phone: '0811-1234-5567',
      address: 'Jl. Menteng Raya No. 48, Jakarta Pusat',
      education: 'S1 Sastra',
      occupation: 'Ibu Rumah Tangga',
      passportNumber: 'C1122335',
      passportIssueDate: '2024-04-01',
      passportExpiryDate: '2029-04-01',
      mahramStatus: 'Istri (Mahram Tn. Bambang)',
      meningitisVaccine: 'Sudah',
      polioVaccine: 'Sudah',
      uniformSize: 'L',
      documents: { ktp: true, kk: true, paspor: true, bukuNikahAkte: true, pasFoto: true, vaksin: true },
      documentNotes: 'Lengkap.',
      payments: [
        { id: 'PAY-019', receiptNumber: `KWT-${prefix}-202610-019`, date: '2026-10-20', termName: 'DP Booking Seat', amount: 50000000, bank: 'Mandiri', method: 'Transfer Manual', reference: 'TRF-MDR-11002', notes: 'DP Haji VIP', recordedBy: 'Admin Pusat' },
        { id: 'PAY-020', receiptNumber: `KWT-${prefix}-202611-020`, date: '2026-11-28', termName: 'Termin 1 (Maktab VIP)', amount: 67500000, bank: 'Mandiri', method: 'Transfer Manual', reference: 'TRF-MDR-11553', notes: 'Termin 1', recordedBy: 'Admin Pusat' },
        { id: 'PAY-021', receiptNumber: `KWT-${prefix}-202612-021`, date: '2026-12-20', termName: 'Pelunasan', amount: 67500000, bank: 'Mandiri', method: 'Transfer Manual', reference: 'TRF-MDR-11998', notes: 'Lunas', recordedBy: 'Admin Pusat' }
      ],
      souvenirs: []
    },
    {
      id: 'JMH-013',
      bookingCode: `${prefix}-2705-013`,
      kloterId: 'KLT-03',
      variant: 'Quad',
      agentId: 'AGN-SBY',
      registeredAt: '2026-11-12',
      fullName: 'H. ABDUL GHONI',
      nik: '3578101508700002',
      gender: 'L',
      birthPlace: 'Gresik',
      birthDate: '1970-08-15',
      fatherName: 'KHOLIL',
      phone: '0813-3000-7711',
      address: 'Jl. Darmo Permai Selatan No. 30, Surabaya',
      education: 'S1 Syariah',
      occupation: 'Pengusaha',
      passportNumber: 'D3019283',
      passportIssueDate: '2025-02-02',
      passportExpiryDate: '2030-02-02',
      mahramStatus: 'Mandiri (Laki-laki)',
      meningitisVaccine: 'Sudah',
      polioVaccine: 'Belum',
      uniformSize: 'XXL',
      documents: { ktp: true, kk: true, paspor: true, bukuNikahAkte: true, pasFoto: true, vaksin: false },
      documentNotes: 'Menunggu update vaksin polio.',
      payments: [
        { id: 'PAY-022', receiptNumber: `KWT-${prefix}-202611-022`, date: '2026-11-12', termName: 'DP Booking Seat', amount: 35000000, bank: 'BSI', method: 'Transfer Manual', reference: 'TRF-BSI-88012', notes: 'DP Haji Quad', recordedBy: 'Agen Surabaya' }
      ],
      souvenirs: []
    },
    {
      id: 'JMH-014',
      bookingCode: `${prefix}-2703-014`,
      kloterId: 'KLT-01',
      variant: 'Triple',
      agentId: 'AGN-BDG',
      registeredAt: '2026-12-14',
      fullName: 'NENG RINA MARLINA',
      nik: '3273054405900006',
      gender: 'P',
      birthPlace: 'Cimahi',
      birthDate: '1990-05-04',
      fatherName: 'TATANG HIDAYAT',
      phone: '0878-2211-9900',
      address: 'Jl. Amir Mahmud No. 19, Cimahi',
      education: 'S1 Pendidikan',
      occupation: 'Dosen',
      passportNumber: 'C9988112',
      passportIssueDate: '2024-11-01',
      passportExpiryDate: '2029-11-01',
      mahramStatus: 'Nisaa (Berangkat Bersama Ibu)',
      meningitisVaccine: 'Sudah',
      polioVaccine: 'Sudah',
      uniformSize: 'M',
      documents: { ktp: true, kk: true, paspor: true, bukuNikahAkte: true, pasFoto: true, vaksin: true },
      documentNotes: 'Lengkap.',
      payments: [
        { id: 'PAY-023', receiptNumber: `KWT-${prefix}-202612-023`, date: '2026-12-14', termName: 'DP Pendaftaran', amount: 5000000, bank: 'BSI', method: 'Transfer Manual', reference: 'TRF-BSI-10928', notes: 'DP Triple', recordedBy: 'Agen Bandung' }
      ],
      souvenirs: []
    }
  ]

  const requests = [
    {
      id: 'REQ-001',
      createdAt: '2026-12-15',
      requesterName: 'Keluarga Besar H. Ahmad Sudirman (12 Orang)',
      phone: '0812-2233-8899',
      agentId: 'AGN-BDG',
      agentName: 'Cabang Bandung',
      requestedDeparture: '2027-06-15',
      paxCount: 12,
      packagePreference: 'Umroh Private Keluarga 10 Hari + Kereta Cepat Haramain',
      specialNotes: 'Minta tanggal keberangkatan libur sekolah Juni, 4 kamar Triple di Fairmont Makkah & muthawwif khusus keluarga.',
      status: 'Dihitung Biaya',
      quotedPrice: 'Rp 43.500.000 / pax',
      adminNotes: 'Sedang konfirmasi allotment hotel Fairmont & jadwal Saudia Airlines untuk 12 seat.'
    },
    {
      id: 'REQ-002',
      createdAt: '2026-12-22',
      requesterName: 'Rombongan Majelis Taklim Al-Ikhlas Surabaya (25 Orang)',
      phone: '0813-3344-5566',
      agentId: 'AGN-SBY',
      agentName: 'Cabang Surabaya',
      requestedDeparture: '2027-05-02',
      paxCount: 25,
      packagePreference: 'Umroh Plus Turki 14 Hari (Start SUB)',
      specialNotes: 'Ingin keberangkatan langsung dari Juanda Surabaya (SUB), hotel bintang 5 Makkah/Madinah.',
      status: 'Baru',
      quotedPrice: '',
      adminNotes: ''
    },
    {
      id: 'REQ-003',
      createdAt: '2026-12-10',
      requesterName: 'Ibu Hj. Fatimah Az-Zahra (3 Orang Lansia)',
      phone: '0856-4455-6677',
      agentId: 'AGN-MLG',
      agentName: 'Cabang Malang',
      requestedDeparture: '2027-03-20',
      paxCount: 3,
      packagePreference: 'Umroh VIP Pendampingan Khusus Lansia (9 Hari)',
      specialNotes: 'Membutuhkan 2 kursi roda, pendorong resmi Masjidil Haram, dan kamar lantai rendah dekat lift.',
      status: 'Disetujui',
      quotedPrice: 'Rp 39.000.000 / pax',
      adminNotes: 'Disetujui. Sudah dialokasikan ke kamar Triple dekat lift dan 1 pendamping khusus.'
    }
  ]

  const activities = [
    { id: 'ACT-01', time: '2026-12-22 14:30', actor: 'Agen Surabaya', action: 'Mengirim Request Jamaah baru: Rombongan Majelis Taklim Al-Ikhlas (25 pax).' },
    { id: 'ACT-02', time: '2026-12-22 11:15', actor: 'Staf CS', action: 'Mencatat pembayaran Termin 1 Rp 14.500.000 untuk Budi Santoso Pratama.' },
    { id: 'ACT-03', time: '2026-12-21 16:00', actor: 'Staf CS', action: 'Menyerahkan koper & kain ihram kepada Hendra Wijaya Kusuma.' },
    { id: 'ACT-04', time: '2026-12-14 09:45', actor: 'Agen Bandung', action: 'Mendaftarkan jamaah baru Neng Rina Marlina ke Kloter Syawal 1448H (Triple).' }
  ]

  return {
    kloters,
    agents,
    souvenirCatalog: JSON.parse(JSON.stringify(SOUVENIR_CATALOG)),
    jamaah,
    requests,
    activities,
    receiptCounter: 24,
    bookingCounter: 15
  }
}
