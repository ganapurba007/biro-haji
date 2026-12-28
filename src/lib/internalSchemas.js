import { z } from 'zod'

export const jamaahSchema = z.object({
  fullName: z.string().trim().min(3, 'Nama sesuai paspor minimal 3 karakter'),
  nik: z.string().trim().regex(/^\d{16}$/, 'NIK harus tepat 16 digit angka'),
  gender: z.enum(['L', 'P'], { message: 'Pilih jenis kelamin' }),
  birthPlace: z.string().trim().min(2, 'Tempat lahir wajib diisi'),
  birthDate: z.string().trim().min(1, 'Tanggal lahir wajib diisi'),
  fatherName: z.string().trim().min(2, 'Nama ayah kandung wajib diisi'),
  phone: z.string().trim().min(8, 'Nomor HP minimal 8 digit'),
  address: z.string().trim().min(5, 'Alamat lengkap wajib diisi'),
  education: z.string().trim().min(2, 'Pendidikan wajib diisi'),
  occupation: z.string().trim().min(2, 'Pekerjaan wajib diisi'),
  passportNumber: z.string().trim().optional().default(''),
  passportIssueDate: z.string().trim().optional().default(''),
  passportExpiryDate: z.string().trim().optional().default(''),
  mahramStatus: z.string().trim().min(2, 'Status mahram wajib diisi'),
  meningitisVaccine: z.enum(['Sudah', 'Belum']),
  polioVaccine: z.enum(['Sudah', 'Belum']),
  uniformSize: z.enum(['S', 'M', 'L', 'XL', 'XXL']),
  kloterId: z.string().trim().min(1, 'Pilih kloter keberangkatan'),
  variant: z.enum(['Quad', 'Triple', 'Double'])
})

export const paymentSchema = z.object({
  date: z.string().trim().min(1, 'Tanggal pembayaran wajib diisi'),
  termName: z.string().trim().min(2, 'Nama termin wajib diisi'),
  amount: z.coerce.number().positive('Nominal pembayaran harus lebih dari 0'),
  bank: z.string().trim().min(2, 'Bank tujuan wajib dipilih'),
  method: z.string().trim().min(2, 'Metode pembayaran wajib diisi'),
  reference: z.string().trim().min(2, 'Nomor referensi / bukti transfer wajib diisi'),
  notes: z.string().trim().optional().default('')
})

export const requestSchema = z.object({
  requesterName: z.string().trim().min(3, 'Nama pemohon / rombongan wajib diisi'),
  phone: z.string().trim().min(8, 'No. HP / WA pemohon wajib diisi'),
  requestedDeparture: z.string().trim().min(1, 'Perkiraan tanggal berangkat wajib diisi'),
  paxCount: z.coerce.number().int().min(1, 'Jumlah jamaah minimal 1 orang'),
  packagePreference: z.string().trim().min(3, 'Preferensi paket wajib diisi'),
  specialNotes: z.string().trim().min(5, 'Catatan kebutuhan khusus wajib diisi')
})
