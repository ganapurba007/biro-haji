import * as XLSX from 'xlsx'

/**
 * Build Siskopatuh-compliant rows from jamaah list.
 *
 * @param {Array} jamaahList
 * @param {object} helpers { getKloterById, getAgentName, getJamaahFinancials }
 * @returns {Array<object>}
 */
export function buildSiskopatuhRows(jamaahList, { getKloterById, getAgentName, getJamaahFinancials }) {
  return jamaahList.map((j, idx) => {
    const kloter = getKloterById(j.kloterId)
    const fin = getJamaahFinancials(j)
    return {
      'No': idx + 1,
      'Kode Booking': j.bookingCode,
      'Nama Sesuai Paspor': j.fullName,
      'NIK': j.nik,
      'Jenis Kelamin': j.gender === 'L' ? 'Laki-Laki' : 'Perempuan',
      'Tempat Lahir': j.birthPlace,
      'Tanggal Lahir': j.birthDate,
      'Nama Ayah Kandung': j.fatherName,
      'No. HP': j.phone,
      'Alamat': j.address,
      'Pendidikan': j.education,
      'Pekerjaan': j.occupation,
      'No. Paspor': j.passportNumber || '-',
      'Tgl Terbit Paspor': j.passportIssueDate || '-',
      'Tgl Expired Paspor': j.passportExpiryDate || '-',
      'Status Mahram': j.mahramStatus,
      'Vaksin Meningitis': j.meningitisVaccine,
      'Vaksin Polio': j.polioVaccine,
      'Ukuran Seragam': j.uniformSize,
      'Kloter': kloter ? `${kloter.code} - ${kloter.name}` : j.kloterId,
      'Varian Kamar': j.variant,
      'Agen Penginput': getAgentName(j.agentId),
      'Kelengkapan Berkas': fin.docProgress.label,
      'Status Pembayaran': fin.paymentStatus
    }
  })
}

/**
 * Export jamaah list to client-side .xlsx file with Siskopatuh columns.
 */
export function exportSiskopatuhExcel(jamaahList, helpers, tenantSlug = 'travel') {
  const rows = buildSiskopatuhRows(jamaahList, helpers)
  const worksheet = XLSX.utils.json_to_sheet(rows)

  // Set readable column widths
  worksheet['!cols'] = [
    { wch: 5 },  // No
    { wch: 18 }, // Kode Booking
    { wch: 28 }, // Nama
    { wch: 18 }, // NIK
    { wch: 13 }, // JK
    { wch: 15 }, // Tempat Lahir
    { wch: 14 }, // Tgl Lahir
    { wch: 22 }, // Ayah
    { wch: 16 }, // HP
    { wch: 32 }, // Alamat
    { wch: 16 }, // Pendidikan
    { wch: 18 }, // Pekerjaan
    { wch: 14 }, // No Paspor
    { wch: 15 }, // Terbit
    { wch: 15 }, // Expired
    { wch: 24 }, // Mahram
    { wch: 16 }, // Meningitis
    { wch: 14 }, // Polio
    { wch: 14 }, // Seragam
    { wch: 30 }, // Kloter
    { wch: 13 }, // Varian
    { wch: 18 }, // Agen
    { wch: 18 }, // Berkas
    { wch: 16 }  // Pembayaran
  ]

  const workbook = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Data Jamaah Siskopatuh')
  const dateStamp = new Date().toISOString().slice(0, 10)
  const filename = `Siskopatuh_${tenantSlug}_${dateStamp}.xlsx`
  XLSX.writeFile(workbook, filename)
  return filename
}
