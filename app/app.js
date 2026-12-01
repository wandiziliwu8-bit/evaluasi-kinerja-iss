
function formatTanggalSekarangIndo() {
  const d = new Date();
  const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

/* ==========================================================================
   SISTEM INFORMASI PENILAIAN KINERJA KARYAWAN PT ISS INDONESIA
   AREA PENEMPATAN: PEMDA KOTA TANGERANG SELATAN
   DATA RESMI: SHIFT SCHEDULE LENGKAP DENGAN NIK ASLI & SANDI AWAL = NIK
   ========================================================================== */

// --- BASIS DATA AWAL SISTEM ---
const INITIAL_DATA = {
  currentUser: null,
  activeRole: null,
  activeTab: 'dashboard',
  
  // Pengguna Terdaftar (Admin & Supervisor)
  users: [
  {
    "id": 1,
    "username": "admin",
    "nik": "admin",
    "role": "admin",
    "roleLabel": "Admin / HRD",
    "nama": "Administrator HRD PT ISS",
    "status": "Tetap",
    "password": "admin"
  },
  {
    "id": 2,
    "username": "51200",
    "nik": "51200",
    "role": "supervisor",
    "roleLabel": "Service Supervisor",
    "nama": "SAYUTI",
    "status": "Tetap",
    "password": "51200"
  },
  {
    "id": 3,
    "username": "R1649339",
    "nik": "R1649339",
    "role": "supervisor",
    "roleLabel": "Leader Cleaning",
    "nama": "AYU ANASTASYA ASTUTI",
    "status": "Tetap",
    "password": "R1649339"
  },
  {
    "id": 4,
    "username": "R1634454",
    "nik": "R1634454",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "AMINUDIN",
    "status": "Tetap",
    "karyawanId": 1,
    "password": "R1634454"
  },
  {
    "id": 5,
    "username": "R1650923",
    "nik": "R1650923",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "NURIYAH",
    "status": "Tetap",
    "karyawanId": 2,
    "password": "R1650923"
  },
  {
    "id": 6,
    "username": "R1647863",
    "nik": "R1647863",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "MUHAMAD KOMARUDIN",
    "status": "Tetap",
    "karyawanId": 3,
    "password": "R1647863"
  },
  {
    "id": 7,
    "username": "R1661044",
    "nik": "R1661044",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "NURSAIMA",
    "status": "Tetap",
    "karyawanId": 4,
    "password": "R1661044"
  },
  {
    "id": 8,
    "username": "R1652286",
    "nik": "R1652286",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "ANGGA SETIA DARMA",
    "status": "Kontrak",
    "karyawanId": 5,
    "password": "R1652286"
  },
  {
    "id": 9,
    "username": "1674679",
    "nik": "1674679",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "BALQIS SASKIA",
    "status": "Tetap",
    "karyawanId": 6,
    "password": "1674679"
  },
  {
    "id": 10,
    "username": "1693760",
    "nik": "1693760",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "MUHAMAD ATTAMI",
    "status": "Kontrak",
    "karyawanId": 7,
    "password": "1693760"
  },
  {
    "id": 11,
    "username": "R1652453",
    "nik": "R1652453",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "AGI HARYADI",
    "status": "Tetap",
    "karyawanId": 8,
    "password": "R1652453"
  },
  {
    "id": 12,
    "username": "R1662149",
    "nik": "R1662149",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "WIDIASTUTI",
    "status": "Tetap",
    "karyawanId": 9,
    "password": "R1662149"
  },
  {
    "id": 13,
    "username": "1693757",
    "nik": "1693757",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "ENDI DIKA SETIAWAN",
    "status": "Tetap",
    "karyawanId": 10,
    "password": "1693757"
  },
  {
    "id": 14,
    "username": "R1655282",
    "nik": "R1655282",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "ANDI CAHYADI",
    "status": "Kontrak",
    "karyawanId": 11,
    "password": "R1655282"
  },
  {
    "id": 15,
    "username": "R1655163",
    "nik": "R1655163",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "LINA YUNITA",
    "status": "Tetap",
    "karyawanId": 12,
    "password": "R1655163"
  },
  {
    "id": 16,
    "username": "R1647582",
    "nik": "R1647582",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "MARMO",
    "status": "Tetap",
    "karyawanId": 13,
    "password": "R1647582"
  },
  {
    "id": 17,
    "username": "1693759",
    "nik": "1693759",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "MAULANA RIFKI",
    "status": "Kontrak",
    "karyawanId": 14,
    "password": "1693759"
  },
  {
    "id": 18,
    "username": "R1662016",
    "nik": "R1662016",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "RIZALDI",
    "status": "Kontrak",
    "karyawanId": 15,
    "password": "R1662016"
  },
  {
    "id": 19,
    "username": "R1654165",
    "nik": "R1654165",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "PENTI ALIAN SARI",
    "status": "Tetap",
    "karyawanId": 16,
    "password": "R1654165"
  },
  {
    "id": 20,
    "username": "1687783",
    "nik": "1687783",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "ROSITA",
    "status": "Tetap",
    "karyawanId": 17,
    "password": "1687783"
  },
  {
    "id": 21,
    "username": "R1662022",
    "nik": "R1662022",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "YUDI IRAWAN",
    "status": "Tetap",
    "karyawanId": 18,
    "password": "R1662022"
  },
  {
    "id": 22,
    "username": "R1652506",
    "nik": "R1652506",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "DENI SAPUTRA",
    "status": "Tetap",
    "karyawanId": 19,
    "password": "R1652506"
  },
  {
    "id": 23,
    "username": "1678514",
    "nik": "1678514",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "OSEP SOBARLI",
    "status": "Tetap",
    "karyawanId": 20,
    "password": "1678514"
  },
  {
    "id": 24,
    "username": "R1655138",
    "nik": "R1655138",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "ALDI SETIYAWAN",
    "status": "Kontrak",
    "karyawanId": 21,
    "password": "R1655138"
  },
  {
    "id": 25,
    "username": "R1658018",
    "nik": "R1658018",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "DERMAWAN RESKI SAPUTRA",
    "status": "Tetap",
    "karyawanId": 22,
    "password": "R1658018"
  },
  {
    "id": 26,
    "username": "R1652759",
    "nik": "R1652759",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "RITA NURDIANA",
    "status": "Tetap",
    "karyawanId": 23,
    "password": "R1652759"
  },
  {
    "id": 27,
    "username": "R1655130",
    "nik": "R1655130",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "ANGGA KURNIA",
    "status": "Kontrak",
    "karyawanId": 24,
    "password": "R1655130"
  },
  {
    "id": 28,
    "username": "R1652455",
    "nik": "R1652455",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "KOMALASARI",
    "status": "Tetap",
    "karyawanId": 25,
    "password": "R1652455"
  },
  {
    "id": 29,
    "username": "R1652274",
    "nik": "R1652274",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "TAUOFIK INDIARTO",
    "status": "Tetap",
    "karyawanId": 26,
    "password": "R1652274"
  },
  {
    "id": 30,
    "username": "R1652508",
    "nik": "R1652508",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "MARNI ANDANI",
    "status": "Tetap",
    "karyawanId": 27,
    "password": "R1652508"
  },
  {
    "id": 31,
    "username": "1678558",
    "nik": "1678558",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "WINI ANGGRAINI",
    "status": "Kontrak",
    "karyawanId": 28,
    "password": "1678558"
  },
  {
    "id": 32,
    "username": "1693757",
    "nik": "1693757",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "NUR RISMAWATI",
    "status": "Tetap",
    "karyawanId": 29,
    "password": "1693757"
  },
  {
    "id": 33,
    "username": "R1662012",
    "nik": "R1662012",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "JUPRIYADI",
    "status": "Tetap",
    "karyawanId": 30,
    "password": "R1662012"
  },
  {
    "id": 34,
    "username": "R1652454",
    "nik": "R1652454",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "ALIEFRAINANTO",
    "status": "Tetap",
    "karyawanId": 31,
    "password": "R1652454"
  },
  {
    "id": 35,
    "username": "1693145",
    "nik": "1693145",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "MARDIANA NURISNAINI",
    "status": "Tetap",
    "karyawanId": 32,
    "password": "1693145"
  },
  {
    "id": 36,
    "username": "R1652458",
    "nik": "R1652458",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "RANGGA MAULANA",
    "status": "Kontrak",
    "karyawanId": 33,
    "password": "R1652458"
  },
  {
    "id": 37,
    "username": "1693755",
    "nik": "1693755",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "WANDI ERNIAWAN ZILIWU",
    "status": "Kontrak",
    "karyawanId": 34,
    "password": "1693755"
  },
  {
    "id": 38,
    "username": "R1653243",
    "nik": "R1653243",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "SRI WIDIAWATI",
    "status": "Tetap",
    "karyawanId": 35,
    "password": "R1653243"
  },
  {
    "id": 39,
    "username": "R1648476",
    "nik": "R1648476",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "WAHYUDI",
    "status": "Tetap",
    "karyawanId": 36,
    "password": "R1648476"
  },
  {
    "id": 40,
    "username": "R1652457",
    "nik": "R1652457",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "MARIAH",
    "status": "Tetap",
    "karyawanId": 37,
    "password": "R1652457"
  },
  {
    "id": 41,
    "username": "R1652845",
    "nik": "R1652845",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "JAENUDIN",
    "status": "Tetap",
    "karyawanId": 38,
    "password": "R1652845"
  },
  {
    "id": 42,
    "username": "R1662018",
    "nik": "R1662018",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "HUSEIN",
    "status": "Tetap",
    "karyawanId": 39,
    "password": "R1662018"
  },
  {
    "id": 43,
    "username": "R1656386",
    "nik": "R1656386",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "FADLI WAHYU R",
    "status": "Kontrak",
    "karyawanId": 40,
    "password": "R1656386"
  },
  {
    "id": 44,
    "username": "R1652456",
    "nik": "R1652456",
    "role": "karyawan",
    "roleLabel": "Cleaner CS",
    "nama": "KIKI MAULANA",
    "status": "Kontrak",
    "karyawanId": 41,
    "password": "R1652456"
  }
],

  // Data Karyawan Lapangan Cleaning Service Lapangan dengan NIK Asli dari Jadwal Shift
  karyawan: [
  {
    "id": 1,
    "nik": "R1634454",
    "nama": "AMINUDIN",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "R1634454"
  },
  {
    "id": 2,
    "nik": "R1650923",
    "nama": "NURIYAH",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "R1650923"
  },
  {
    "id": 3,
    "nik": "R1647863",
    "nama": "MUHAMAD KOMARUDIN",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "R1647863"
  },
  {
    "id": 4,
    "nik": "R1661044",
    "nama": "NURSAIMA",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "R1661044"
  },
  {
    "id": 5,
    "nik": "R1652286",
    "nama": "ANGGA SETIA DARMA",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Kontrak",
    "password": "R1652286"
  },
  {
    "id": 6,
    "nik": "1674679",
    "nama": "BALQIS SASKIA",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "1674679"
  },
  {
    "id": 7,
    "nik": "1693760",
    "nama": "MUHAMAD ATTAMI",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Kontrak",
    "password": "1693760"
  },
  {
    "id": 8,
    "nik": "R1652453",
    "nama": "AGI HARYADI",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "R1652453"
  },
  {
    "id": 9,
    "nik": "R1662149",
    "nama": "WIDIASTUTI",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "R1662149"
  },
  {
    "id": 10,
    "nik": "1693757",
    "nama": "ENDI DIKA SETIAWAN",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "1693757"
  },
  {
    "id": 11,
    "nik": "R1655282",
    "nama": "ANDI CAHYADI",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Kontrak",
    "password": "R1655282"
  },
  {
    "id": 12,
    "nik": "R1655163",
    "nama": "LINA YUNITA",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "R1655163"
  },
  {
    "id": 13,
    "nik": "R1647582",
    "nama": "MARMO",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "R1647582"
  },
  {
    "id": 14,
    "nik": "1693759",
    "nama": "MAULANA RIFKI",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Kontrak",
    "password": "1693759"
  },
  {
    "id": 15,
    "nik": "R1662016",
    "nama": "RIZALDI",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Kontrak",
    "password": "R1662016"
  },
  {
    "id": 16,
    "nik": "R1654165",
    "nama": "PENTI ALIAN SARI",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "R1654165"
  },
  {
    "id": 17,
    "nik": "1687783",
    "nama": "ROSITA",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "1687783"
  },
  {
    "id": 18,
    "nik": "R1662022",
    "nama": "YUDI IRAWAN",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "R1662022"
  },
  {
    "id": 19,
    "nik": "R1652506",
    "nama": "DENI SAPUTRA",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "R1652506"
  },
  {
    "id": 20,
    "nik": "1678514",
    "nama": "OSEP SOBARLI",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "1678514"
  },
  {
    "id": 21,
    "nik": "R1655138",
    "nama": "ALDI SETIYAWAN",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Kontrak",
    "password": "R1655138"
  },
  {
    "id": 22,
    "nik": "R1658018",
    "nama": "DERMAWAN RESKI SAPUTRA",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "R1658018"
  },
  {
    "id": 23,
    "nik": "R1652759",
    "nama": "RITA NURDIANA",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "R1652759"
  },
  {
    "id": 24,
    "nik": "R1655130",
    "nama": "ANGGA KURNIA",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Kontrak",
    "password": "R1655130"
  },
  {
    "id": 25,
    "nik": "R1652455",
    "nama": "KOMALASARI",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "R1652455"
  },
  {
    "id": 26,
    "nik": "R1652274",
    "nama": "TAUOFIK INDIARTO",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "R1652274"
  },
  {
    "id": 27,
    "nik": "R1652508",
    "nama": "MARNI ANDANI",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "R1652508"
  },
  {
    "id": 28,
    "nik": "1678558",
    "nama": "WINI ANGGRAINI",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Kontrak",
    "password": "1678558"
  },
  {
    "id": 29,
    "nik": "1693757",
    "nama": "NUR RISMAWATI",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "1693757"
  },
  {
    "id": 30,
    "nik": "R1662012",
    "nama": "JUPRIYADI",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "R1662012"
  },
  {
    "id": 31,
    "nik": "R1652454",
    "nama": "ALIEFRAINANTO",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "R1652454"
  },
  {
    "id": 32,
    "nik": "1693145",
    "nama": "MARDIANA NURISNAINI",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "1693145"
  },
  {
    "id": 33,
    "nik": "R1652458",
    "nama": "RANGGA MAULANA",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Kontrak",
    "password": "R1652458"
  },
  {
    "id": 34,
    "nik": "1693755",
    "nama": "WANDI ERNIAWAN ZILIWU",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Kontrak",
    "password": "1693755"
  },
  {
    "id": 35,
    "nik": "R1653243",
    "nama": "SRI WIDIAWATI",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "R1653243"
  },
  {
    "id": 36,
    "nik": "R1648476",
    "nama": "WAHYUDI",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "R1648476"
  },
  {
    "id": 37,
    "nik": "R1652457",
    "nama": "MARIAH",
    "jabatan": "Cleaner",
    "gender": "W",
    "status": "Tetap",
    "password": "R1652457"
  },
  {
    "id": 38,
    "nik": "R1652845",
    "nama": "JAENUDIN",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "R1652845"
  },
  {
    "id": 39,
    "nik": "R1662018",
    "nama": "HUSEIN",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Tetap",
    "password": "R1662018"
  },
  {
    "id": 40,
    "nik": "R1656386",
    "nama": "FADLI WAHYU R",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Kontrak",
    "password": "R1656386"
  },
  {
    "id": 41,
    "nik": "R1652456",
    "nama": "KIKI MAULANA",
    "jabatan": "Cleaner",
    "gender": "P",
    "status": "Kontrak",
    "password": "R1652456"
  }
],

  // Parameter Pembobotan 4 Aspek Penilaian PT ISS
  bobotAspek: {
    disiplin: 0.20,      // 20%
    kualitas: 0.35,      // 35%
    tanggungJawab: 0.25, // 25%
    kerjasama: 0.20      // 20%
  },

  // Periode Evaluasi
    periode: [
    { id: 1, kode: 'PER-2026-10', nama: 'Periode Oktober 2026', tglMulai: '2026-10-01', tglSelesai: '2026-10-31', status: 'Aktif' },
    { id: 2, kode: 'PER-2026-09', nama: 'Periode September 2026', tglMulai: '2026-09-01', tglSelesai: '2026-09-30', status: 'Selesai' },
    { id: 3, kode: 'PER-2026-08', nama: 'Periode Agustus 2026', tglMulai: '2026-08-01', tglSelesai: '2026-08-31', status: 'Selesai' }
  ],

  // Data Penilaian Kinerja Karyawan
  penilaian: [
  {
    "id": 1,
    "karyawanId": 1,
    "periodeId": 1,
    "skorDisiplin": 92,
    "skorKualitas": 88,
    "skorTanggungJawab": 85,
    "skorKerjasama": 90,
    "nilaiAkhir": 88.45,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk AMINUDIN terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 2,
    "karyawanId": 2,
    "periodeId": 1,
    "skorDisiplin": 85,
    "skorKualitas": 84,
    "skorTanggungJawab": 80,
    "skorKerjasama": 85,
    "nilaiAkhir": 83.4,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk NURIYAH terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 3,
    "karyawanId": 3,
    "periodeId": 1,
    "skorDisiplin": 80,
    "skorKualitas": 78,
    "skorTanggungJawab": 76,
    "skorKerjasama": 80,
    "nilaiAkhir": 78.3,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk MUHAMAD KOMARUDIN terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 4,
    "karyawanId": 4,
    "periodeId": 1,
    "skorDisiplin": 88,
    "skorKualitas": 85,
    "skorTanggungJawab": 82,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.85,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk NURSAIMA terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 5,
    "karyawanId": 5,
    "periodeId": 1,
    "skorDisiplin": 82,
    "skorKualitas": 80,
    "skorTanggungJawab": 85,
    "skorKerjasama": 80,
    "nilaiAkhir": 81.65,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk ANGGA SETIA DARMA terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 6,
    "karyawanId": 6,
    "periodeId": 1,
    "skorDisiplin": 95,
    "skorKualitas": 92,
    "skorTanggungJawab": 90,
    "skorKerjasama": 90,
    "nilaiAkhir": 91.7,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk BALQIS SASKIA terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 7,
    "karyawanId": 7,
    "periodeId": 1,
    "skorDisiplin": 84,
    "skorKualitas": 82,
    "skorTanggungJawab": 80,
    "skorKerjasama": 84,
    "nilaiAkhir": 82.3,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk MUHAMAD ATTAMI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 8,
    "karyawanId": 8,
    "periodeId": 1,
    "skorDisiplin": 86,
    "skorKualitas": 85,
    "skorTanggungJawab": 84,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.95,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk AGI HARYADI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 9,
    "karyawanId": 9,
    "periodeId": 1,
    "skorDisiplin": 88,
    "skorKualitas": 86,
    "skorTanggungJawab": 85,
    "skorKerjasama": 88,
    "nilaiAkhir": 86.55,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk WIDIASTUTI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 10,
    "karyawanId": 10,
    "periodeId": 1,
    "skorDisiplin": 80,
    "skorKualitas": 82,
    "skorTanggungJawab": 80,
    "skorKerjasama": 80,
    "nilaiAkhir": 80.7,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk ENDI DIKA SETIAWAN terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 11,
    "karyawanId": 11,
    "periodeId": 1,
    "skorDisiplin": 85,
    "skorKualitas": 84,
    "skorTanggungJawab": 82,
    "skorKerjasama": 85,
    "nilaiAkhir": 83.9,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk ANDI CAHYADI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 12,
    "karyawanId": 12,
    "periodeId": 1,
    "skorDisiplin": 90,
    "skorKualitas": 88,
    "skorTanggungJawab": 86,
    "skorKerjasama": 90,
    "nilaiAkhir": 88.3,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk LINA YUNITA terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 13,
    "karyawanId": 13,
    "periodeId": 1,
    "skorDisiplin": 82,
    "skorKualitas": 80,
    "skorTanggungJawab": 78,
    "skorKerjasama": 82,
    "nilaiAkhir": 80.3,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk MARMO terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 14,
    "karyawanId": 14,
    "periodeId": 1,
    "skorDisiplin": 84,
    "skorKualitas": 82,
    "skorTanggungJawab": 85,
    "skorKerjasama": 80,
    "nilaiAkhir": 82.75,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk MAULANA RIFKI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 15,
    "karyawanId": 15,
    "periodeId": 1,
    "skorDisiplin": 86,
    "skorKualitas": 85,
    "skorTanggungJawab": 84,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.95,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk RIZALDI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 16,
    "karyawanId": 16,
    "periodeId": 1,
    "skorDisiplin": 88,
    "skorKualitas": 86,
    "skorTanggungJawab": 85,
    "skorKerjasama": 88,
    "nilaiAkhir": 86.55,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk PENTI ALIAN SARI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 17,
    "karyawanId": 17,
    "periodeId": 1,
    "skorDisiplin": 82,
    "skorKualitas": 84,
    "skorTanggungJawab": 80,
    "skorKerjasama": 82,
    "nilaiAkhir": 82.2,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk ROSITA terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 18,
    "karyawanId": 18,
    "periodeId": 1,
    "skorDisiplin": 85,
    "skorKualitas": 86,
    "skorTanggungJawab": 84,
    "skorKerjasama": 85,
    "nilaiAkhir": 85.1,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk YUDI IRAWAN terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 19,
    "karyawanId": 19,
    "periodeId": 1,
    "skorDisiplin": 90,
    "skorKualitas": 88,
    "skorTanggungJawab": 88,
    "skorKerjasama": 90,
    "nilaiAkhir": 88.8,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk DENI SAPUTRA terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 20,
    "karyawanId": 20,
    "periodeId": 1,
    "skorDisiplin": 86,
    "skorKualitas": 85,
    "skorTanggungJawab": 82,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.45,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk OSEP SOBARLI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 21,
    "karyawanId": 21,
    "periodeId": 1,
    "skorDisiplin": 92,
    "skorKualitas": 90,
    "skorTanggungJawab": 90,
    "skorKerjasama": 92,
    "nilaiAkhir": 90.8,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk ALDI SETIYAWAN terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 22,
    "karyawanId": 22,
    "periodeId": 1,
    "skorDisiplin": 88,
    "skorKualitas": 86,
    "skorTanggungJawab": 88,
    "skorKerjasama": 88,
    "nilaiAkhir": 87.3,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk DERMAWAN RESKI SAPUTRA terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 23,
    "karyawanId": 23,
    "periodeId": 1,
    "skorDisiplin": 90,
    "skorKualitas": 88,
    "skorTanggungJawab": 85,
    "skorKerjasama": 90,
    "nilaiAkhir": 88.05,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk RITA NURDIANA terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 24,
    "karyawanId": 24,
    "periodeId": 1,
    "skorDisiplin": 84,
    "skorKualitas": 82,
    "skorTanggungJawab": 80,
    "skorKerjasama": 84,
    "nilaiAkhir": 82.3,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk ANGGA KURNIA terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 25,
    "karyawanId": 25,
    "periodeId": 1,
    "skorDisiplin": 88,
    "skorKualitas": 86,
    "skorTanggungJawab": 85,
    "skorKerjasama": 88,
    "nilaiAkhir": 86.55,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk KOMALASARI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 26,
    "karyawanId": 26,
    "periodeId": 1,
    "skorDisiplin": 85,
    "skorKualitas": 84,
    "skorTanggungJawab": 82,
    "skorKerjasama": 85,
    "nilaiAkhir": 83.9,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk TAUOFIK INDIARTO terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 27,
    "karyawanId": 27,
    "periodeId": 1,
    "skorDisiplin": 80,
    "skorKualitas": 78,
    "skorTanggungJawab": 80,
    "skorKerjasama": 80,
    "nilaiAkhir": 79.3,
    "grade": "B",
    "kategori": "Baik",
    "status": "DRAFT",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk MARNI ANDANI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": null
  },
  {
    "id": 28,
    "karyawanId": 28,
    "periodeId": 1,
    "skorDisiplin": 86,
    "skorKualitas": 85,
    "skorTanggungJawab": 82,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.45,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk WINI ANGGRAINI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 29,
    "karyawanId": 29,
    "periodeId": 1,
    "skorDisiplin": 84,
    "skorKualitas": 82,
    "skorTanggungJawab": 80,
    "skorKerjasama": 84,
    "nilaiAkhir": 82.3,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk NUR RISMAWATI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 30,
    "karyawanId": 30,
    "periodeId": 1,
    "skorDisiplin": 88,
    "skorKualitas": 86,
    "skorTanggungJawab": 85,
    "skorKerjasama": 88,
    "nilaiAkhir": 86.55,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk JUPRIYADI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 31,
    "karyawanId": 31,
    "periodeId": 1,
    "skorDisiplin": 82,
    "skorKualitas": 80,
    "skorTanggungJawab": 80,
    "skorKerjasama": 82,
    "nilaiAkhir": 80.8,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk ALIEFRAINANTO terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 32,
    "karyawanId": 32,
    "periodeId": 1,
    "skorDisiplin": 85,
    "skorKualitas": 84,
    "skorTanggungJawab": 82,
    "skorKerjasama": 85,
    "nilaiAkhir": 83.9,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk MARDIANA NURISNAINI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 33,
    "karyawanId": 33,
    "periodeId": 1,
    "skorDisiplin": 80,
    "skorKualitas": 82,
    "skorTanggungJawab": 80,
    "skorKerjasama": 80,
    "nilaiAkhir": 80.7,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk RANGGA MAULANA terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 34,
    "karyawanId": 34,
    "periodeId": 1,
    "skorDisiplin": 86,
    "skorKualitas": 85,
    "skorTanggungJawab": 84,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.95,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk WANDI ERNIAWAN ZILIWU terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 35,
    "karyawanId": 35,
    "periodeId": 1,
    "skorDisiplin": 88,
    "skorKualitas": 86,
    "skorTanggungJawab": 85,
    "skorKerjasama": 88,
    "nilaiAkhir": 86.55,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk SRI WIDIAWATI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 36,
    "karyawanId": 36,
    "periodeId": 1,
    "skorDisiplin": 82,
    "skorKualitas": 80,
    "skorTanggungJawab": 80,
    "skorKerjasama": 82,
    "nilaiAkhir": 80.8,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk WAHYUDI terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 37,
    "karyawanId": 37,
    "periodeId": 1,
    "skorDisiplin": 85,
    "skorKualitas": 84,
    "skorTanggungJawab": 82,
    "skorKerjasama": 85,
    "nilaiAkhir": 83.9,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk MARIAH terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 38,
    "karyawanId": 38,
    "periodeId": 1,
    "skorDisiplin": 90,
    "skorKualitas": 88,
    "skorTanggungJawab": 86,
    "skorKerjasama": 90,
    "nilaiAkhir": 88.3,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk JAENUDIN terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 39,
    "karyawanId": 39,
    "periodeId": 1,
    "skorDisiplin": 84,
    "skorKualitas": 82,
    "skorTanggungJawab": 80,
    "skorKerjasama": 84,
    "nilaiAkhir": 82.3,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk HUSEIN terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 40,
    "karyawanId": 40,
    "periodeId": 1,
    "skorDisiplin": 88,
    "skorKualitas": 86,
    "skorTanggungJawab": 85,
    "skorKerjasama": 88,
    "nilaiAkhir": 86.55,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk FADLI WAHYU R terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 41,
    "karyawanId": 41,
    "periodeId": 1,
    "skorDisiplin": 85,
    "skorKualitas": 84,
    "skorTanggungJawab": 82,
    "skorKerjasama": 85,
    "nilaiAkhir": 83.9,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan Oktober 2026 untuk KIKI MAULANA terlaksana dengan baik.",
    "tglPenilaian": "2026-10-15",
    "tglFinalisasi": "2026-10-16 10:00:00"
  },
  {
    "id": 42,
    "karyawanId": 1,
    "periodeId": 2,
    "skorDisiplin": 90,
    "skorKualitas": 87,
    "skorTanggungJawab": 86,
    "skorKerjasama": 90,
    "nilaiAkhir": 87.95,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk AMINUDIN telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 43,
    "karyawanId": 2,
    "periodeId": 2,
    "skorDisiplin": 86,
    "skorKualitas": 86,
    "skorTanggungJawab": 79,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.05,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk NURIYAH telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 44,
    "karyawanId": 3,
    "periodeId": 2,
    "skorDisiplin": 78,
    "skorKualitas": 80,
    "skorTanggungJawab": 77,
    "skorKerjasama": 80,
    "nilaiAkhir": 78.85,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk MUHAMAD KOMARUDIN telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 45,
    "karyawanId": 4,
    "periodeId": 2,
    "skorDisiplin": 89,
    "skorKualitas": 84,
    "skorTanggungJawab": 81,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.45,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk NURSAIMA telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 46,
    "karyawanId": 5,
    "periodeId": 2,
    "skorDisiplin": 80,
    "skorKualitas": 82,
    "skorTanggungJawab": 86,
    "skorKerjasama": 80,
    "nilaiAkhir": 82.2,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk ANGGA SETIA DARMA telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 47,
    "karyawanId": 6,
    "periodeId": 2,
    "skorDisiplin": 96,
    "skorKualitas": 94,
    "skorTanggungJawab": 89,
    "skorKerjasama": 90,
    "nilaiAkhir": 92.35,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk BALQIS SASKIA telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 48,
    "karyawanId": 7,
    "periodeId": 2,
    "skorDisiplin": 82,
    "skorKualitas": 81,
    "skorTanggungJawab": 81,
    "skorKerjasama": 84,
    "nilaiAkhir": 81.8,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk MUHAMAD ATTAMI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 49,
    "karyawanId": 8,
    "periodeId": 2,
    "skorDisiplin": 87,
    "skorKualitas": 87,
    "skorTanggungJawab": 83,
    "skorKerjasama": 85,
    "nilaiAkhir": 85.6,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk AGI HARYADI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 50,
    "karyawanId": 9,
    "periodeId": 2,
    "skorDisiplin": 86,
    "skorKualitas": 88,
    "skorTanggungJawab": 86,
    "skorKerjasama": 88,
    "nilaiAkhir": 87.1,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk WIDIASTUTI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 51,
    "karyawanId": 10,
    "periodeId": 2,
    "skorDisiplin": 81,
    "skorKualitas": 81,
    "skorTanggungJawab": 79,
    "skorKerjasama": 80,
    "nilaiAkhir": 80.3,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk ENDI DIKA SETIAWAN telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 52,
    "karyawanId": 11,
    "periodeId": 2,
    "skorDisiplin": 83,
    "skorKualitas": 86,
    "skorTanggungJawab": 83,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.45,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk ANDI CAHYADI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 53,
    "karyawanId": 12,
    "periodeId": 2,
    "skorDisiplin": 91,
    "skorKualitas": 90,
    "skorTanggungJawab": 85,
    "skorKerjasama": 90,
    "nilaiAkhir": 88.95,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk LINA YUNITA telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 54,
    "karyawanId": 13,
    "periodeId": 2,
    "skorDisiplin": 80,
    "skorKualitas": 79,
    "skorTanggungJawab": 79,
    "skorKerjasama": 82,
    "nilaiAkhir": 79.8,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk MARMO telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 55,
    "karyawanId": 14,
    "periodeId": 2,
    "skorDisiplin": 85,
    "skorKualitas": 84,
    "skorTanggungJawab": 84,
    "skorKerjasama": 80,
    "nilaiAkhir": 83.4,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk MAULANA RIFKI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 56,
    "karyawanId": 15,
    "periodeId": 2,
    "skorDisiplin": 84,
    "skorKualitas": 87,
    "skorTanggungJawab": 85,
    "skorKerjasama": 85,
    "nilaiAkhir": 85.5,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk RIZALDI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 57,
    "karyawanId": 16,
    "periodeId": 2,
    "skorDisiplin": 89,
    "skorKualitas": 85,
    "skorTanggungJawab": 84,
    "skorKerjasama": 88,
    "nilaiAkhir": 86.15,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk PENTI ALIAN SARI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 58,
    "karyawanId": 17,
    "periodeId": 2,
    "skorDisiplin": 80,
    "skorKualitas": 86,
    "skorTanggungJawab": 81,
    "skorKerjasama": 82,
    "nilaiAkhir": 82.75,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk ROSITA telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 59,
    "karyawanId": 18,
    "periodeId": 2,
    "skorDisiplin": 86,
    "skorKualitas": 88,
    "skorTanggungJawab": 83,
    "skorKerjasama": 85,
    "nilaiAkhir": 85.75,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk YUDI IRAWAN telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 60,
    "karyawanId": 19,
    "periodeId": 2,
    "skorDisiplin": 88,
    "skorKualitas": 87,
    "skorTanggungJawab": 89,
    "skorKerjasama": 90,
    "nilaiAkhir": 88.3,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk DENI SAPUTRA telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 61,
    "karyawanId": 20,
    "periodeId": 2,
    "skorDisiplin": 87,
    "skorKualitas": 87,
    "skorTanggungJawab": 81,
    "skorKerjasama": 85,
    "nilaiAkhir": 85.1,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk OSEP SOBARLI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 62,
    "karyawanId": 21,
    "periodeId": 2,
    "skorDisiplin": 90,
    "skorKualitas": 92,
    "skorTanggungJawab": 91,
    "skorKerjasama": 92,
    "nilaiAkhir": 91.35,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk ALDI SETIYAWAN telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 63,
    "karyawanId": 22,
    "periodeId": 2,
    "skorDisiplin": 89,
    "skorKualitas": 85,
    "skorTanggungJawab": 87,
    "skorKerjasama": 88,
    "nilaiAkhir": 86.9,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk DERMAWAN RESKI SAPUTRA telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 64,
    "karyawanId": 23,
    "periodeId": 2,
    "skorDisiplin": 88,
    "skorKualitas": 90,
    "skorTanggungJawab": 86,
    "skorKerjasama": 90,
    "nilaiAkhir": 88.6,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk RITA NURDIANA telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 65,
    "karyawanId": 24,
    "periodeId": 2,
    "skorDisiplin": 85,
    "skorKualitas": 84,
    "skorTanggungJawab": 79,
    "skorKerjasama": 84,
    "nilaiAkhir": 82.95,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk ANGGA KURNIA telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 66,
    "karyawanId": 25,
    "periodeId": 2,
    "skorDisiplin": 86,
    "skorKualitas": 85,
    "skorTanggungJawab": 86,
    "skorKerjasama": 88,
    "nilaiAkhir": 86.05,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk KOMALASARI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 67,
    "karyawanId": 26,
    "periodeId": 2,
    "skorDisiplin": 86,
    "skorKualitas": 86,
    "skorTanggungJawab": 81,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.55,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk TAUOFIK INDIARTO telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 68,
    "karyawanId": 27,
    "periodeId": 2,
    "skorDisiplin": 78,
    "skorKualitas": 80,
    "skorTanggungJawab": 81,
    "skorKerjasama": 80,
    "nilaiAkhir": 79.85,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk MARNI ANDANI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 69,
    "karyawanId": 28,
    "periodeId": 2,
    "skorDisiplin": 87,
    "skorKualitas": 84,
    "skorTanggungJawab": 81,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.05,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk WINI ANGGRAINI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 70,
    "karyawanId": 29,
    "periodeId": 2,
    "skorDisiplin": 82,
    "skorKualitas": 84,
    "skorTanggungJawab": 81,
    "skorKerjasama": 84,
    "nilaiAkhir": 82.85,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk NUR RISMAWATI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 71,
    "karyawanId": 30,
    "periodeId": 2,
    "skorDisiplin": 89,
    "skorKualitas": 88,
    "skorTanggungJawab": 84,
    "skorKerjasama": 88,
    "nilaiAkhir": 87.2,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk JUPRIYADI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 72,
    "karyawanId": 31,
    "periodeId": 2,
    "skorDisiplin": 80,
    "skorKualitas": 79,
    "skorTanggungJawab": 81,
    "skorKerjasama": 82,
    "nilaiAkhir": 80.3,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk ALIEFRAINANTO telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 73,
    "karyawanId": 32,
    "periodeId": 2,
    "skorDisiplin": 86,
    "skorKualitas": 86,
    "skorTanggungJawab": 81,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.55,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk MARDIANA NURISNAINI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 74,
    "karyawanId": 33,
    "periodeId": 2,
    "skorDisiplin": 78,
    "skorKualitas": 84,
    "skorTanggungJawab": 81,
    "skorKerjasama": 80,
    "nilaiAkhir": 81.25,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk RANGGA MAULANA telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 75,
    "karyawanId": 34,
    "periodeId": 2,
    "skorDisiplin": 87,
    "skorKualitas": 84,
    "skorTanggungJawab": 83,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.55,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk WANDI ERNIAWAN ZILIWU telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 76,
    "karyawanId": 35,
    "periodeId": 2,
    "skorDisiplin": 86,
    "skorKualitas": 88,
    "skorTanggungJawab": 86,
    "skorKerjasama": 88,
    "nilaiAkhir": 87.1,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk SRI WIDIAWATI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 77,
    "karyawanId": 36,
    "periodeId": 2,
    "skorDisiplin": 83,
    "skorKualitas": 82,
    "skorTanggungJawab": 79,
    "skorKerjasama": 82,
    "nilaiAkhir": 81.45,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk WAHYUDI telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 78,
    "karyawanId": 37,
    "periodeId": 2,
    "skorDisiplin": 83,
    "skorKualitas": 83,
    "skorTanggungJawab": 83,
    "skorKerjasama": 85,
    "nilaiAkhir": 83.4,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk MARIAH telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 79,
    "karyawanId": 38,
    "periodeId": 2,
    "skorDisiplin": 91,
    "skorKualitas": 90,
    "skorTanggungJawab": 85,
    "skorKerjasama": 90,
    "nilaiAkhir": 88.95,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk JAENUDIN telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 80,
    "karyawanId": 39,
    "periodeId": 2,
    "skorDisiplin": 82,
    "skorKualitas": 84,
    "skorTanggungJawab": 81,
    "skorKerjasama": 84,
    "nilaiAkhir": 82.85,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk HUSEIN telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 81,
    "karyawanId": 40,
    "periodeId": 2,
    "skorDisiplin": 89,
    "skorKualitas": 85,
    "skorTanggungJawab": 84,
    "skorKerjasama": 88,
    "nilaiAkhir": 86.15,
    "grade": "A",
    "kategori": "Sangat Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk FADLI WAHYU R telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  },
  {
    "id": 82,
    "karyawanId": 41,
    "periodeId": 2,
    "skorDisiplin": 83,
    "skorKualitas": 86,
    "skorTanggungJawab": 83,
    "skorKerjasama": 85,
    "nilaiAkhir": 84.45,
    "grade": "B",
    "kategori": "Baik",
    "status": "FINAL",
    "catatanSpv": "Kinerja kebersihan bulan September 2026 untuk KIKI MAULANA telah selesai dievaluasi.",
    "tglPenilaian": "2026-09-18",
    "tglFinalisasi": "2026-09-20 14:00:00"
  }
]
};

// --- DATA PERSISTENCE (BUMP KEY TO pt_iss_auth_v12 DENGAN PENGECEKAN LENGKAP) ---
const STORAGE_KEY = 'pt_iss_auth_v12';

function getDb() {
  const data = localStorage.getItem(STORAGE_KEY);
  if (!data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
    return JSON.parse(JSON.stringify(INITIAL_DATA));
  }
  try {
    const parsed = JSON.parse(data);
    // Pastikan 41 karyawan dan data user lengkap
    if (!parsed.karyawan || parsed.karyawan.length < 40 || !parsed.users) {
      parsed.karyawan = INITIAL_DATA.karyawan;
      parsed.users = INITIAL_DATA.users;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
    }
    return parsed;
  } catch (e) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_DATA));
    return JSON.parse(JSON.stringify(INITIAL_DATA));
  }
}

function saveLocalDbOnly(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function saveDb(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
  // Sinkronisasi otomatis ke Cloud Firebase
  pendingCloudSyncPromise = syncToCloud(db);
}


/* ==========================================================================
   FIREBASE REALTIME CLOUD DATABASE SYNC ENGINE
   Sinkronisasi Otomatis Multi-Device (HP & Komputer/Laptop 100% Real-Time)
   Database: https://evaluasi-karyawan-iss-default-rtdb.asia-southeast1.firebasedatabase.app/
   ========================================================================== */
const FIREBASE_DB_ENDPOINT = 'https://evaluasi-karyawan-iss-default-rtdb.asia-southeast1.firebasedatabase.app/pt_iss_data.json';
const FIREBASE_TS_ENDPOINT = 'https://evaluasi-karyawan-iss-default-rtdb.asia-southeast1.firebasedatabase.app/pt_iss_data/lastUpdated.json';

let isCloudSyncing = false;
let localCloudTimestamp = null;
let pendingCloudSyncPromise = null;
let activeSyncFromCloudPromise = null;

function updateSyncStatusBadge(status) {
  const badge = document.getElementById('cloud-sync-badge');
  if (!badge) return;

  if (status === 'syncing') {
    badge.className = 'sync-badge sync-active';
    badge.innerHTML = `
      <span class="sync-dot sync-pulse"></span>
      <span class="sync-text">Menyinkronkan...</span>
    `;
  } else if (status === 'connected') {
    badge.className = 'sync-badge sync-online';
    badge.innerHTML = `
      <span class="sync-dot online"></span>
      <span class="sync-text">Cloud Terhubung</span>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-left: 2px;"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
    `;
    badge.title = 'Tersambung ke Google Firebase Realtime Database. Klik untuk sinkronisasi instan.';
  } else {
    badge.className = 'sync-badge sync-offline';
    badge.innerHTML = `
      <span class="sync-dot offline"></span>
      <span class="sync-text">Offline</span>
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-left: 2px;"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.67"/></svg>
    `;
    badge.title = 'Mode offline/lokal. Klik untuk mencoba menghubungkan kembali.';
  }
}

// 1. Tarik data dari Cloud Firebase
async function syncFromCloud(silent = false) {
  if (isCloudSyncing && activeSyncFromCloudPromise) {
    return activeSyncFromCloudPromise;
  }
  isCloudSyncing = true;
  updateSyncStatusBadge('syncing');

  activeSyncFromCloudPromise = (async () => {
    try {
      const res = await fetch(FIREBASE_DB_ENDPOINT + '?ts=' + Date.now(), {
        cache: 'no-store'
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const cloudData = await res.json();

      if (cloudData && cloudData.karyawan && Array.isArray(cloudData.karyawan) && cloudData.penilaian) {
        const localData = getDb();
        const currentLoggedInUser = localData.currentUser;
        const currentActiveRole = localData.activeRole;
        const currentActiveTab = localData.activeTab;

        // Amankan sesi login akun lokal pengguna
        cloudData.currentUser = currentLoggedInUser;
        cloudData.activeRole = currentActiveRole;
        cloudData.activeTab = currentActiveTab;

        localStorage.setItem(STORAGE_KEY, JSON.stringify(cloudData));
        localCloudTimestamp = cloudData.lastUpdated;

        updateSyncStatusBadge('connected');
        if (!silent) {
          showToast('Data berhasil disinkronkan dari Cloud Database!', 'success');
          renderApp();
        } else {
          const isUserTyping = document.activeElement &&
            (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA' || document.activeElement.tagName === 'SELECT');
          if (!isUserTyping) {
            renderApp();
          }
        }
      }
    } catch (err) {
      console.warn('Sync from cloud notice:', err);
      updateSyncStatusBadge('offline');
      if (!silent) {
        showToast('Koneksi Cloud Database gagal, menggunakan data lokal.', 'warning');
      }
    } finally {
      isCloudSyncing = false;
      activeSyncFromCloudPromise = null;
    }
  })();

  return activeSyncFromCloudPromise;
}

// 2. Kirim perubahan data lokal ke Cloud Firebase
async function syncToCloud(db) {
  updateSyncStatusBadge('syncing');
  try {
    const payload = JSON.parse(JSON.stringify(db));
    payload.currentUser = null;
    payload.activeRole = null;
    payload.activeTab = 'dashboard';
    payload.lastUpdated = new Date().toISOString();
    payload.updatedBy = (db.currentUser ? db.currentUser.nama + ' (' + db.currentUser.role + ')' : 'Pengguna') + ' - ' + (window.innerWidth < 768 ? 'Mobile HP' : 'Desktop PC');

    const res = await fetch(FIREBASE_DB_ENDPOINT, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      localCloudTimestamp = payload.lastUpdated;
      updateSyncStatusBadge('connected');
    } else {
      updateSyncStatusBadge('offline');
    }
  } catch (err) {
    console.warn('Sync to cloud error:', err);
    updateSyncStatusBadge('offline');
  }
}

// 3. Pengecekan perubahan berkala (Polling sangat ringan ~50 bytes per cek)
async function checkCloudUpdates() {
  if (isCloudSyncing || pendingCloudSyncPromise) return;
  try {
    const res = await fetch(FIREBASE_TS_ENDPOINT + '?ts=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) return;
    const remoteTimestamp = await res.json();
    if (remoteTimestamp && localCloudTimestamp && remoteTimestamp !== localCloudTimestamp) {
      console.log('Perubahan baru terdeteksi di Cloud Firebase. Menyinkronkan...');
      await syncFromCloud(true);
    }
  } catch (e) {
    // Diamkan agar tidak mengganggu bila jaringan terputus sejenak
  }
}

// Jalankan polling setiap 7 detik dan saat layar fokus kembali
setInterval(checkCloudUpdates, 7000);
window.addEventListener('focus', () => {
  checkCloudUpdates();
});

async function syncBeforeLogin() {
  try {
    if (pendingCloudSyncPromise) {
      await Promise.race([pendingCloudSyncPromise, new Promise(r => setTimeout(r, 2500))]);
      return;
    }
    if (activeSyncFromCloudPromise) {
      await Promise.race([activeSyncFromCloudPromise, new Promise(r => setTimeout(r, 2500))]);
    }
    await Promise.race([
      (async () => {
        const tsRes = await fetch(FIREBASE_TS_ENDPOINT + '?ts=' + Date.now(), { cache: 'no-store' });
        if (!tsRes.ok) return;
        const remoteTs = await tsRes.json();
        if (!localCloudTimestamp || (remoteTs && remoteTs !== localCloudTimestamp)) {
          await syncFromCloud(true);
        }
      })(),
      new Promise(r => setTimeout(r, 2500))
    ]);
  } catch (e) {
    // Tetap izinkan login menggunakan cache lokal jika offline
  }
}


function formatTanggalIndo(dateStr) {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length !== 3) return dateStr;
  const bln = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];
  const bIndex = parseInt(parts[1], 10) - 1;
  return `${parseInt(parts[2], 10)} ${bln[bIndex] || parts[1]} ${parts[0]}`;
}

// Helper sinkronisasi karyawan yang sedang login
function getCurrentKaryawan(db) {
  if (!db || !db.currentUser) return (db && db.karyawan) ? db.karyawan[0] : null;
  const u = db.currentUser;
  let k = null;
  if (u.karyawanId) {
    k = db.karyawan.find(item => item.id === Number(u.karyawanId));
  }
  if (!k && u.nik) {
    k = db.karyawan.find(item => String(item.nik).toLowerCase() === String(u.nik).toLowerCase());
  }
  if (!k && u.username) {
    k = db.karyawan.find(item => String(item.nik).toLowerCase() === String(u.username).toLowerCase());
  }
  if (!k && u.nama) {
    k = db.karyawan.find(item => item.nama.toLowerCase() === u.nama.toLowerCase());
  }
  if (!k) {
    k = {
      id: u.id || 999,
      nik: u.nik || u.username || '-',
      nama: u.nama || 'Pengguna',
      jabatan: u.role === 'supervisor' ? 'Supervisor Operasional' : (u.role === 'admin' ? 'Administrator HRD' : 'Cleaner'),
      status: u.status || 'Tetap'
    };
  }
  return k;
}

function escapeHtml(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getRoleDisplayLabel(role) {
  if (role === 'admin') return 'ADMIN';
  if (role === 'supervisor') return 'SUPERVISOR';
  return 'CLEANER';
}

function findLinkedKaryawan(db, user, prevHints) {
  const list = (db && db.karyawan) || [];
  if (!user) return null;
  if (user.karyawanId) {
    const byId = list.find(item => Number(item.id) === Number(user.karyawanId));
    if (byId) return byId;
  }
  const candidates = [
    prevHints && prevHints.prevNik,
    prevHints && prevHints.prevUsername,
    user.nik,
    user.username
  ].filter(Boolean).map(v => String(v).toLowerCase().trim());

  for (const cand of candidates) {
    const byNik = list.find(item =>
      (item.nik && String(item.nik).toLowerCase().trim() === cand) ||
      (item.username && String(item.username).toLowerCase().trim() === cand)
    );
    if (byNik) return byNik;
  }

  const nameCandidates = [
    prevHints && prevHints.prevNama,
    user.nama
  ].filter(Boolean).map(v => String(v).toLowerCase().trim());

  for (const n of nameCandidates) {
    const byName = list.find(item => item.nama && String(item.nama).toLowerCase().trim() === n);
    if (byName) return byName;
  }
  return null;
}

// Urutan hierarki jabatan resmi PT ISS: Admin -> Supervisor -> Cleaner
function getJabatanRank(item) {
  if (!item) return 99;
  const role = String(item.role || '').toLowerCase().trim();
  const label = String(item.jabatan || item.roleLabel || '').toLowerCase().trim();

  if (role === 'admin' || label.includes('admin') || label.includes('hrd')) return 1;
  if (role === 'supervisor' || label.includes('supervisor') || label.includes('spv') || label.includes('leader')) return 2;
  if (role === 'karyawan' || label.includes('cleaner') || label.includes('cleaning')) return 3;
  return 4;
}

function compareByJabatanDanNama(a, b) {
  const rankA = getJabatanRank(a);
  const rankB = getJabatanRank(b);
  if (rankA !== rankB) return rankA - rankB;

  const namaA = String(a && a.nama ? a.nama : '').trim();
  const namaB = String(b && b.nama ? b.nama : '').trim();
  return namaA.localeCompare(namaB, 'id', { sensitivity: 'base' });
}

function getSortedUsers(db) {
  return [...((db && db.users) || [])].sort(compareByJabatanDanNama);
}

function getSortedKaryawan(db) {
  return [...((db && db.karyawan) || [])].sort(compareByJabatanDanNama);
}

// --- UTILITY KALKULASI & TOAST ---
function hitungNilaiDanGrade(disiplin, kualitas, tanggungJawab, kerjasama, bobot) {
  const d = Number(disiplin);
  const k = Number(kualitas);
  const t = Number(tanggungJawab);
  const c = Number(kerjasama);

  const totalNilai = (d * bobot.disiplin) + (k * bobot.kualitas) + (t * bobot.tanggungJawab) + (c * bobot.kerjasama);
  const nilaiAkhir = Math.round(totalNilai * 100) / 100;

  let grade = 'E';
  let kategori = 'Sangat Kurang';

  if (nilaiAkhir >= 85) {
    grade = 'A';
    kategori = 'Sangat Baik';
  } else if (nilaiAkhir >= 75) {
    grade = 'B';
    kategori = 'Baik';
  } else if (nilaiAkhir >= 65) {
    grade = 'C';
    kategori = 'Cukup';
  } else if (nilaiAkhir >= 55) {
    grade = 'D';
    kategori = 'Kurang';
  } else {
    grade = 'E';
    kategori = 'Sangat Kurang';
  }

  return { nilaiAkhir, grade, kategori };
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast toast-' + type;
  
  let iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><polyline points="20 6 9 17 4 12"></polyline></svg>';
  if (type === 'danger') {
    iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>';
  } else if (type === 'info') {
    iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';
  } else if (type === 'warning') {
    iconSvg = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>';
  }

  toast.innerHTML = iconSvg + ' <span>' + message + '</span>';
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

// --- PROSES LOGIN OTOMATIS BERDASARKAN NIK / USERNAME + KATA SANDI ---
async function handleLogin(e) {
  if (e) e.preventDefault();
  const roleSelect = document.getElementById('login-role');
  const usernameInput = document.getElementById('username');
  const passwordInput = document.getElementById('password');
  const errorAlert = document.getElementById('login-error-alert');
  const errorDesc = document.getElementById('login-error-desc');

  const selectedRole = roleSelect ? roleSelect.value.trim() : '';
  const inputVal = usernameInput ? usernameInput.value.trim().toLowerCase() : '';
  const password = passwordInput ? passwordInput.value.trim() : '';

  // Reset tampilan error
  if (errorAlert) errorAlert.classList.remove('show');
  if (roleSelect) roleSelect.classList.remove('is-invalid');
  if (usernameInput) usernameInput.classList.remove('is-invalid');
  if (passwordInput) passwordInput.classList.remove('is-invalid');

  if (!inputVal) {
    if (errorAlert) errorAlert.classList.add('show');
    if (usernameInput) usernameInput.classList.add('is-invalid');
    if (errorDesc) errorDesc.innerHTML = 'Silakan masukkan <b>Nomor Induk Karyawan (NIK) atau Username</b> Anda.';
    return;
  }

  // Pastikan data kredensial terbaru dari Cloud Firebase sudah ditarik sebelum verifikasi
  await syncBeforeLogin();

  const db = getDb();
  let matchedUser = null;
  let expectedPassword = '';

  const buildMatchedKaryawan = (kObj, uObj) => {
    const targetK = kObj || {};
    const targetU = uObj || {};
    const activePassword = targetU.password || targetK.password || targetU.nik || targetU.username || targetK.nik || '';
    return {
      user: {
        id: targetU.id || (100 + (targetK.id || 0)),
        username: targetU.username || targetK.nik,
        nik: targetU.nik || targetK.nik,
        role: 'karyawan',
        nama: targetU.nama || targetK.nama,
        karyawanId: targetU.karyawanId || targetK.id,
        unit: (targetK.gedung || 'Gedung Pemda') + ' (' + (targetK.shift || 'Shift Pagi') + ')',
        password: activePassword
      },
      pass: activePassword
    };
  };

  // 1. PRIORITAS UTAMA: Cocokkan persis (exact) username atau NIK pada db.users
  const exactUser = db.users.find(x =>
    (!selectedRole || x.role === selectedRole) &&
    ((x.username && x.username.toLowerCase() === inputVal) ||
     (x.nik && x.nik.toLowerCase() === inputVal))
  );

  if (exactUser) {
    if (exactUser.role === 'karyawan') {
      const linkedK = findLinkedKaryawan(db, exactUser);
      const built = buildMatchedKaryawan(linkedK, exactUser);
      matchedUser = built.user;
      expectedPassword = built.pass;
    } else {
      matchedUser = exactUser;
      expectedPassword = exactUser.password || exactUser.username || exactUser.nik || (exactUser.role === 'admin' ? 'admin' : '');
    }
  }

  // 2. Cocokkan persis NIK / username pada db.karyawan (jika belum terdaftar di db.users)
  if (!matchedUser && (!selectedRole || selectedRole === 'karyawan')) {
    const exactK = db.karyawan.find(x =>
      (x.nik && x.nik.toLowerCase() === inputVal) ||
      (x.username && x.username.toLowerCase() === inputVal)
    );
    if (exactK) {
      const linkedU = db.users.find(x =>
        x.role === 'karyawan' &&
        (x.karyawanId === exactK.id ||
         (x.nik && x.nik.toLowerCase() === String(exactK.nik).toLowerCase()) ||
         (x.nama && exactK.nama && x.nama.toLowerCase() === exactK.nama.toLowerCase()))
      );
      const built = buildMatchedKaryawan(exactK, linkedU);
      matchedUser = built.user;
      expectedPassword = built.pass;
    }
  }

  // 3. Fallback Admin shortcut
  if (!matchedUser && (!selectedRole || selectedRole === 'admin')) {
    if (inputVal === 'admin' || inputVal === 'iss-adm-01' || inputVal === 'administrator') {
      const u = db.users.find(x => x.role === 'admin');
      if (u) {
        matchedUser = u;
        expectedPassword = u.password || u.username || 'admin';
      }
    }
  }

  // 4. Fallback pencarian berdasarkan nama lengkap atau kata utuh untuk Supervisor
  if (!matchedUser && (!selectedRole || selectedRole === 'supervisor')) {
    const spv = db.users.find(x => {
      if (x.role !== 'supervisor' || !x.nama) return false;
      const words = x.nama.toLowerCase().trim().split(/\s+/);
      return x.nama.toLowerCase().trim() === inputVal || words.includes(inputVal);
    });
    if (spv) {
      matchedUser = spv;
      expectedPassword = spv.password || spv.nik;
    }
  }

  // 5. Fallback pencarian berdasarkan nama lengkap atau kata utuh untuk Cleaner (tanpa partial substring)
  if (!matchedUser && (!selectedRole || selectedRole === 'karyawan')) {
    let uByName = db.users.find(x => {
      if (x.role !== 'karyawan' || !x.nama) return false;
      const words = x.nama.toLowerCase().trim().split(/\s+/);
      return x.nama.toLowerCase().trim() === inputVal || words.includes(inputVal);
    });
    let kByName = db.karyawan.find(x => {
      if (!x.nama) return false;
      const words = x.nama.toLowerCase().trim().split(/\s+/);
      return x.nama.toLowerCase().trim() === inputVal || words.includes(inputVal);
    });
    if (uByName || kByName) {
      if (uByName && !kByName) kByName = findLinkedKaryawan(db, uByName);
      if (kByName && !uByName) {
        uByName = db.users.find(x => x.role === 'karyawan' && (x.karyawanId === kByName.id || x.nik === kByName.nik));
      }
      const built = buildMatchedKaryawan(kByName, uByName);
      matchedUser = built.user;
      expectedPassword = built.pass;
    }
  }

  // Jika akun tidak ditemukan
  if (!matchedUser) {
    if (errorAlert) errorAlert.classList.add('show');
    if (usernameInput) usernameInput.classList.add('is-invalid');
    if (errorDesc) {
      errorDesc.innerHTML = 'Akun atau NIK "<b>' + escapeHtml(usernameInput.value) + '</b>" tidak terdaftar di sistem.<br><small style="color:var(--text-muted)">Pastikan NIK atau Username yang Anda masukkan sudah benar.</small>';
    }
    return;
  }

  // Verifikasi Kata Sandi
  const isPassValid = (password === expectedPassword);

  if (!isPassValid) {
    if (errorAlert) errorAlert.classList.add('show');
    if (passwordInput) passwordInput.classList.add('is-invalid');
    if (errorDesc) {
      errorDesc.innerHTML = 'Kata sandi salah untuk akun <b>' + escapeHtml(matchedUser.nama) + '</b>.<br><small style="color:var(--text-muted)">Harap gunakan kata sandi terbaru Anda.</small>';
    }
    return;
  }

  // Login berhasil (simpan sesi lokal saja tanpa menimpa Cloud Firebase)
  db.currentUser = matchedUser;
  db.activeRole = matchedUser.role;
  db.activeTab = (matchedUser.role === 'karyawan') ? 'karyawan-scorecard' : 'dashboard';
  saveLocalDbOnly(db);

  showToast('Berhasil masuk sebagai ' + matchedUser.nama, 'success');
  renderApp();
}

function handleLogout() {
  const db = getDb();
  db.currentUser = null;
  db.activeRole = null;
  saveLocalDbOnly(db);
  showToast('Anda telah keluar dari sistem.', 'info');
  renderApp();
}

// --- HELPER LOGIN MODERN ---
function quickFill(user, pass) {
  const uInput = document.getElementById('username');
  const pInput = document.getElementById('password');
  const errBox = document.getElementById('login-error-alert');
  if (errBox) errBox.classList.remove('show');
  
  if (uInput) {
    uInput.value = user;
    uInput.classList.remove('is-invalid');
  }
  if (pInput) {
    pInput.value = pass;
    pInput.classList.remove('is-invalid');
  }
  
  // Langsung proses login 1-klik untuk kemudahan pengujian
  handleLogin();
}

function togglePasswordVisibility() {
  const pInput = document.getElementById('password');
  const eyeIcon = document.getElementById('eye-icon');
  if (!pInput) return;
  
  if (pInput.type === 'password') {
    pInput.type = 'text';
    if (eyeIcon) {
      eyeIcon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
    }
  } else {
    pInput.type = 'password';
    if (eyeIcon) {
      eyeIcon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
    }
  }
}

function toggleDemoHelp() {
  showToast('Akun bawaan: Admin (admin / admin), Supervisor (51200 / 51200), Karyawan (31634454 / 31634454).', 'info');
}

function toggleMobileSidebar() {
  const sidebar = document.getElementById('app-sidebar') || document.querySelector('.sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (sidebar) sidebar.classList.toggle('open');
  if (backdrop) backdrop.classList.toggle('active');
}

function closeMobileSidebar() {
  const sidebar = document.getElementById('app-sidebar') || document.querySelector('.sidebar');
  const backdrop = document.getElementById('sidebar-backdrop');
  if (sidebar) sidebar.classList.remove('open');
  if (backdrop) backdrop.classList.remove('active');
}

function switchTab(tabId) {
  const db = getDb();
  db.activeTab = tabId;
  saveLocalDbOnly(db);
  if (db.currentUser) {
    renderSidebar(db.currentUser.role);
  }
  renderContent();
  closeMobileSidebar();
}

// --- RENDER APLIKASI UTAMA SETELAH LOGIN ---
function renderApp() {
  const db = getDb();
  const loginSection = document.getElementById('login-section');
  const appContainer = document.getElementById('app-container');

  if (!db.currentUser) {
    if (loginSection) loginSection.style.display = 'flex';
    if (appContainer) {
      appContainer.style.display = 'none';
      appContainer.classList.remove('active');
    }
    const pField = document.getElementById('password');
    if (pField) pField.value = '';
    return;
  }

  if (loginSection) loginSection.style.display = 'none';
  if (appContainer) {
    appContainer.style.display = 'flex';
    appContainer.classList.add('active');
  }

  // Perbarui data profil pengguna di navbar
  const user = db.currentUser;
  const nameEl = document.getElementById('nav-user-name') || document.getElementById('top-user-name');
  const avatarEl = document.getElementById('nav-user-avatar') || document.getElementById('top-user-avatar');
  const roleEl = document.getElementById('nav-user-role') || document.getElementById('top-user-role-badge');

  if (nameEl) nameEl.innerText = user.nama;
  if (avatarEl) avatarEl.innerText = user.nama.charAt(0);
  if (roleEl) {
    roleEl.className = 'role-tag role-' + user.role;
    roleEl.innerText = getRoleDisplayLabel(user.role);
  }

  renderSidebar(user.role);
  renderContent();
}

// --- IKON NAVIGASI RESMI SISTEM (STANDAR ENTERPRISE SVG) ---
const NAV_ICONS = {
  dashboard: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9"></rect><rect x="14" y="3" width="7" height="5"></rect><rect x="14" y="12" width="7" height="9"></rect><rect x="3" y="16" width="7" height="5"></rect></svg>',
  users: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>',
  karyawan: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>',
  bobot: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="21" x2="4" y2="14"></line><line x1="4" y1="10" x2="4" y2="3"></line><line x1="12" y1="21" x2="12" y2="12"></line><line x1="12" y1="8" x2="12" y2="3"></line><line x1="20" y1="21" x2="20" y2="16"></line><line x1="20" y1="12" x2="20" y2="3"></line><line x1="1" y1="14" x2="7" y2="14"></line><line x1="9" y1="8" x2="15" y2="8"></line><line x1="17" y1="16" x2="23" y2="16"></line></svg>',
  periode: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>',
  laporan: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>',
  sandi: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>',
  input: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>',
  finalisasi: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>',
  scorecard: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>',
  feedback: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>',
  profil: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>'
};

// --- SIDEBAR MENU DINAMIS SESUAI HAK AKSES ---
function renderSidebar(role) {
  const menuContainer = document.getElementById('sidebar-menu-list');
  const db = getDb();
  let html = '';

  if (role === 'admin') {
    html = `
      <div class="sidebar-category">Menu Administrator</div>
      <li class="sidebar-item ${db.activeTab === 'dashboard' ? 'active' : ''}" onclick="switchTab('dashboard')">
        <span class="item-icon">${NAV_ICONS.dashboard}</span> <span>Dashboard Utama</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'admin-users' ? 'active' : ''}" onclick="switchTab('admin-users')">
        <span class="item-icon">${NAV_ICONS.users}</span> <span>Kelola Data Pengguna</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'admin-karyawan' ? 'active' : ''}" onclick="switchTab('admin-karyawan')">
        <span class="item-icon">${NAV_ICONS.karyawan}</span> <span>Data 41 Karyawan CS</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'admin-bobot' ? 'active' : ''}" onclick="switchTab('admin-bobot')">
        <span class="item-icon">${NAV_ICONS.bobot}</span> <span>Skala &amp; Bobot Aspek</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'admin-periode' ? 'active' : ''}" onclick="switchTab('admin-periode')">
        <span class="item-icon">${NAV_ICONS.periode}</span> <span>Periode Penilaian</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'spv-finalisasi' ? 'active' : ''}" onclick="switchTab('spv-finalisasi')">
        <span class="item-icon">${NAV_ICONS.finalisasi}</span> <span>Review &amp; Finalisasi</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'laporan' ? 'active' : ''}" onclick="switchTab('laporan')">
        <span class="item-icon">${NAV_ICONS.laporan}</span> <span>Rekap &amp; Cetak Laporan</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'ganti-sandi' ? 'active' : ''}" onclick="switchTab('ganti-sandi')">
        <span class="item-icon">${NAV_ICONS.sandi}</span> <span>Ganti Kata Sandi</span>
      </li>
    `;
  } else if (role === 'supervisor') {
    html = `
      <div class="sidebar-category">Menu Supervisor Operasional</div>
      <li class="sidebar-item ${db.activeTab === 'dashboard' ? 'active' : ''}" onclick="switchTab('dashboard')">
        <span class="item-icon">${NAV_ICONS.dashboard}</span> <span>Dashboard Pengawasan</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'spv-input' ? 'active' : ''}" onclick="switchTab('spv-input')">
        <span class="item-icon">${NAV_ICONS.input}</span> <span>Input Penilaian Kinerja</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'spv-finalisasi' ? 'active' : ''}" onclick="switchTab('spv-finalisasi')">
        <span class="item-icon">${NAV_ICONS.finalisasi}</span> <span>Review &amp; Finalisasi</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'admin-periode' ? 'active' : ''}" onclick="switchTab('admin-periode')">
        <span class="item-icon">${NAV_ICONS.periode}</span> <span>Periode Penilaian</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'laporan' ? 'active' : ''}" onclick="switchTab('laporan')">
        <span class="item-icon">${NAV_ICONS.laporan}</span> <span>Rekap Nilai Karyawan</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'ganti-sandi' ? 'active' : ''}" onclick="switchTab('ganti-sandi')">
        <span class="item-icon">${NAV_ICONS.sandi}</span> <span>Ganti Kata Sandi</span>
      </li>
    `;
  } else if (role === 'karyawan') {
    html = `
      <div class="sidebar-category">Portal Karyawan Cleaning</div>
      <li class="sidebar-item ${db.activeTab === 'karyawan-scorecard' ? 'active' : ''}" onclick="switchTab('karyawan-scorecard')">
        <span class="item-icon">${NAV_ICONS.scorecard}</span> <span>Hasil Penilaian Kinerja</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'karyawan-feedback' ? 'active' : ''}" onclick="switchTab('karyawan-feedback')">
        <span class="item-icon">${NAV_ICONS.feedback}</span> <span>Beri Tanggapan (Feedback)</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'karyawan-profil' ? 'active' : ''}" onclick="switchTab('karyawan-profil')">
        <span class="item-icon">${NAV_ICONS.profil}</span> <span>Profil Saya</span>
      </li>
      <li class="sidebar-item ${db.activeTab === 'ganti-sandi' ? 'active' : ''}" onclick="switchTab('ganti-sandi')">
        <span class="item-icon">${NAV_ICONS.sandi}</span> <span>Ganti Kata Sandi</span>
      </li>
    `;
  }

  menuContainer.innerHTML = html;
}

// Ikon mata SVG profesional untuk toggle password
const SVG_EYE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>';
const SVG_EYE_OFF = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>';

// --- VIEW: GANTI KATA SANDI ---
function renderGantiSandiView(db) {
  const user = db.currentUser;
  return `
    <div class="page-header">
      <div class="page-title-group">
        <h2>Ganti Kata Sandi Akun</h2>
        <p>Perbarui kata sandi akun Anda untuk menjaga keamanan data akun</p>
      </div>
    </div>

    <div class="panel" style="max-width: 580px; margin: 0 auto;">
      <div class="panel-header">
        <div class="panel-title">Formulir Perubahan Sandi</div>
        <span class="badge badge-info">NIK: ${user.nik}</span>
      </div>

      <div style="background: var(--bg-subtle); padding: 14px 16px; border-radius: var(--radius-md); margin-bottom: 20px; font-size: 0.84rem; color: var(--text-secondary); border-left: 4px solid var(--iss-navy);">
        Nama Pengguna: <strong>${user.nama}</strong><br>
        Jabatan: <strong>${getRoleDisplayLabel(user.role)}</strong>
      </div>

      <!-- Alert Box Notifikasi Validasi & Hasil Langsung di Form -->
      <div id="ganti-sandi-alert" style="display: none; padding: 12px 16px; border-radius: var(--radius-md); margin-bottom: 20px; font-size: 0.86rem; line-height: 1.5;"></div>

      <form onsubmit="handleProsesGantiSandi(event)">
        <div class="form-group">
          <label class="form-label" for="old-password">Kata Sandi Saat Ini</label>
          <div style="position: relative;">
            <input type="password" id="old-password" class="form-input" placeholder="Masukkan kata sandi saat ini" required autocomplete="current-password" style="padding-right: 42px;">
            <button type="button" onclick="togglePassField('old-password', this)" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: var(--text-muted); display: flex; align-items: center; justify-content: center; padding: 4px;" title="Lihat/Sembunyikan Sandi">${SVG_EYE}</button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="new-password">Kata Sandi Baru</label>
          <div style="position: relative;">
            <input type="password" id="new-password" class="form-input" placeholder="Minimal 5 karakter &amp; minimal 2 karakter berbeda" required autocomplete="new-password" style="padding-right: 42px;">
            <button type="button" onclick="togglePassField('new-password', this)" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: var(--text-muted); display: flex; align-items: center; justify-content: center; padding: 4px;" title="Lihat/Sembunyikan Sandi">${SVG_EYE}</button>
          </div>
          <div style="margin-top: 6px; font-size: 0.78rem; color: var(--text-muted);">
            Syarat: <strong>Minimal 5 karakter</strong> dan mempunyai <strong>minimal 2 karakter berbeda</strong>.
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="confirm-password">Konfirmasi Kata Sandi Baru</label>
          <div style="position: relative;">
            <input type="password" id="confirm-password" class="form-input" placeholder="Ketik ulang kata sandi baru" required autocomplete="new-password" style="padding-right: 42px;">
            <button type="button" onclick="togglePassField('confirm-password', this)" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); background: none; border: none; cursor: pointer; color: var(--text-muted); display: flex; align-items: center; justify-content: center; padding: 4px;" title="Lihat/Sembunyikan Sandi">${SVG_EYE}</button>
          </div>
        </div>

        <div style="margin-top: 24px; display: flex; gap: 12px;">
          <button type="submit" class="btn btn-primary" style="flex: 1;">
            Simpan Sandi Baru
          </button>
          <button type="button" class="btn btn-outline" onclick="switchTab('dashboard')">
            Batal
          </button>
        </div>
      </form>
    </div>
  `;
}

// Helper untuk tombol tampilkan/sembunyikan sandi (mata)
function togglePassField(fieldId, btn) {
  const el = document.getElementById(fieldId);
  if (!el) return;
  if (el.type === 'password') {
    el.type = 'text';
    if (btn) btn.innerHTML = SVG_EYE_OFF;
  } else {
    el.type = 'password';
    if (btn) btn.innerHTML = SVG_EYE;
  }
}

// --- PROSES SIMPAN GANTI KATA SANDI ---
function handleProsesGantiSandi(e) {
  e.preventDefault();
  const oldPassInput = document.getElementById('old-password');
  const newPassInput = document.getElementById('new-password');
  const confPassInput = document.getElementById('confirm-password');
  const alertEl = document.getElementById('ganti-sandi-alert');

  const oldPass = oldPassInput ? oldPassInput.value.trim() : '';
  const newPass = newPassInput ? newPassInput.value.trim() : '';
  const confPass = confPassInput ? confPassInput.value.trim() : '';

  const setAlert = (message, isSuccess = false) => {
    if (alertEl) {
      alertEl.style.display = 'block';
      if (isSuccess) {
        alertEl.style.background = '#dcfce7';
        alertEl.style.borderLeft = '4px solid #16a34a';
        alertEl.style.color = '#15803d';
        alertEl.innerHTML = message;
      } else {
        alertEl.style.background = '#fee2e2';
        alertEl.style.borderLeft = '4px solid #ef4444';
        alertEl.style.color = '#b91c1c';
        alertEl.innerHTML = `<strong>Pemberitahuan Kesalahan:</strong><br>${message}`;
      }
    }
    if (isSuccess) {
      showToast('Kata sandi berhasil diperbarui!', 'success');
    } else {
      const cleanMsg = message.replace(/<[^>]*>?/gm, '');
      showToast(cleanMsg, 'danger');
    }
  };

  const db = getDb();
  const user = db.currentUser;
  if (!user) {
    setAlert('Sesi pengguna tidak valid. Silakan login kembali.');
    return;
  }

  // 1. Validasi Kolom Terisi
  if (!oldPass) {
    setAlert('Kolom <b>Kata Sandi Saat Ini</b> wajib diisi!');
    if (oldPassInput) oldPassInput.focus();
    return;
  }
  if (!newPass) {
    setAlert('Kolom <b>Kata Sandi Baru</b> wajib diisi!');
    if (newPassInput) newPassInput.focus();
    return;
  }
  if (!confPass) {
    setAlert('Kolom <b>Konfirmasi Kata Sandi Baru</b> wajib diisi!');
    if (confPassInput) confPassInput.focus();
    return;
  }

  // 2. Ambil kata sandi saat ini yang tersimpan di sistem
  let currentSavedPass = user.password || user.nik;
  if (user.role === 'admin' || user.role === 'supervisor') {
    const targetUser = db.users.find(u => (user.nik && u.nik === user.nik) || (user.id && u.id === user.id) || (user.username && u.username === user.username));
    if (targetUser && targetUser.password) currentSavedPass = targetUser.password;
  } else {
    const targetK = findLinkedKaryawan(db, user);
    const targetU = db.users.find(u =>
      (user.id && u.id === user.id) ||
      (user.username && u.username === user.username) ||
      (user.nik && u.nik === user.nik) ||
      (user.karyawanId && u.karyawanId === user.karyawanId)
    );
    if (targetU && targetU.password) currentSavedPass = targetU.password;
    else if (targetK && targetK.password) currentSavedPass = targetK.password;
  }

  // 3. Verifikasi kata sandi saat ini
  const isOldCorrect = (oldPass === currentSavedPass);
  if (!isOldCorrect) {
    setAlert('Kata sandi saat ini yang Anda masukkan salah atau tidak cocok!');
    if (oldPassInput) oldPassInput.focus();
    return;
  }

  // 4. Validasi minimal 5 karakter (panjang kata sandi)
  if (newPass.length < 5) {
    setAlert(`Kata sandi baru minimal harus 5 karakter! (Panjang saat ini: ${newPass.length} karakter)`);
    if (newPassInput) newPassInput.focus();
    return;
  }

  // 5. Validasi minimal 2 karakter berbeda (tidak boleh karakter sama berulang)
  const uniqueChars = new Set(newPass.split('')).size;
  if (uniqueChars < 2) {
    setAlert(`Kata sandi baru harus memiliki <b>minimal 2 karakter berbeda</b>! Tidak boleh menggunakan karakter yang sama semua (misal: "11111" atau "aaaaa").`);
    if (newPassInput) newPassInput.focus();
    return;
  }

  // 6. Validasi kata sandi baru tidak boleh sama dengan kata sandi saat ini
  if (newPass === oldPass || newPass === currentSavedPass) {
    setAlert('Kata sandi baru tidak boleh sama dengan kata sandi saat ini! Silakan gunakan kata sandi baru.');
    if (newPassInput) newPassInput.focus();
    return;
  }

  // 7. Validasi kecocokan konfirmasi kata sandi
  if (newPass !== confPass) {
    setAlert('Konfirmasi kata sandi baru tidak cocok dengan kata sandi baru! Harap ketik ulang dengan benar.');
    if (confPassInput) confPassInput.focus();
    return;
  }

  // === SIMPAN PERUBAHAN KATA SANDI SECARA SINKRON DAN MENYELURUH ===
  user.password = newPass;
  if (db.currentUser) {
    db.currentUser.password = newPass;
  }

  // Sinkronisasi ke db.users
  let userUpdated = false;
  db.users.forEach(u => {
    if ((user.nik && u.nik === user.nik) || 
        (user.id && u.id === user.id) || 
        (user.username && u.username === user.username) || 
        (user.karyawanId && u.karyawanId === user.karyawanId) ||
        (user.nama && u.nama && u.nama.toLowerCase() === user.nama.toLowerCase())) {
      u.password = newPass;
      userUpdated = true;
    }
  });

  // Jika belum ada di db.users (misalnya karyawan lapangan), tambahkan ke db.users
  if (!userUpdated && user.role === 'karyawan') {
    const nextUserId = db.users.length > 0 ? Math.max(...db.users.map(x => Number(x.id) || 0)) + 1 : 1;
    db.users.push({
      id: nextUserId,
      username: user.nik,
      nik: user.nik,
      role: 'karyawan',
      roleLabel: 'Cleaner',
      nama: user.nama,
      status: user.status || 'Tetap',
      karyawanId: user.karyawanId,
      password: newPass
    });
  }

  // Sinkronisasi ke db.karyawan
  if (db.karyawan) {
    db.karyawan.forEach(k => {
      if ((user.nik && k.nik === user.nik) || 
          (user.karyawanId && k.id === user.karyawanId) ||
          (user.nama && k.nama && k.nama.toLowerCase() === user.nama.toLowerCase())) {
        k.password = newPass;
      }
    });
  }

  saveDb(db);

  // Tampilkan notifikasi keberhasilan
  setAlert(`<strong>Kata Sandi Berhasil Diubah!</strong><br>Kata sandi baru Anda telah aktif. Anda dapat langsung menggunakan kata sandi baru ini saat login.`, true);

  // Kosongkan form
  if (oldPassInput) oldPassInput.value = '';
  if (newPassInput) newPassInput.value = '';
  if (confPassInput) confPassInput.value = '';
}

// --- ROUTER KONTEN UTAMA ---
function renderContent() {
  const db = getDb();
  const role = db.activeRole;
  const tab = db.activeTab;
  const contentArea = document.getElementById('main-workspace');

  if (tab === 'ganti-sandi') {
    contentArea.innerHTML = renderGantiSandiView(db);
    return;
  }

  if (tab === 'dashboard') {
    contentArea.innerHTML = renderDashboardView(role, db);
  } else if (tab === 'admin-users') {
    contentArea.innerHTML = renderAdminUsersView(db);
  } else if (tab === 'admin-karyawan') {
    contentArea.innerHTML = renderAdminKaryawanView(db);
  } else if (tab === 'admin-bobot') {
    contentArea.innerHTML = renderAdminBobotView(db);
  } else if (tab === 'admin-periode') {
    contentArea.innerHTML = renderAdminPeriodeView(db);
  } else if (tab === 'spv-input') {
    contentArea.innerHTML = renderSpvInputView(db);
    attachLiveCalculatorListeners();
  } else if (tab === 'spv-finalisasi') {
    contentArea.innerHTML = renderSpvFinalisasiView(db);
  } else if (tab === 'laporan') {
    contentArea.innerHTML = renderLaporanView(db);
  } else if (tab === 'karyawan-scorecard') {
    contentArea.innerHTML = renderKaryawanScorecardView(db);
  } else if (tab === 'karyawan-feedback') {
    contentArea.innerHTML = renderKaryawanFeedbackView(db);
  } else if (tab === 'karyawan-profil') {
    contentArea.innerHTML = renderKaryawanProfilView(db);
  }
}

// ==========================================================================
// 1. DASHBOARD UTAMA (ADMIN & SUPERVISOR)
// ==========================================================================
function renderDashboardView(role, db) {
  const currentPeriodeId = Number(db.selectedPeriodeId || 1);
  const currentPeriode = db.periode.find(p => p.id === currentPeriodeId) || db.periode[0];
  const periodePenilaian = db.penilaian.filter(p => p.periodeId === currentPeriodeId);

  const totalKaryawan = db.karyawan.length;
  const finalCount = periodePenilaian.filter(p => p.status === 'FINAL').length;
  const draftCount = periodePenilaian.filter(p => p.status === 'DRAFT').length;
  const avgScore = periodePenilaian.length > 0 
    ? (periodePenilaian.reduce((acc, curr) => acc + curr.nilaiAkhir, 0) / periodePenilaian.length).toFixed(1)
    : '0.0';

  let avgGrade = 'E';
  let avgKategori = 'Sangat Kurang';
  const numAvg = Number(avgScore);
  if (numAvg >= 85) { avgGrade = 'A'; avgKategori = 'Sangat Baik'; }
  else if (numAvg >= 75) { avgGrade = 'B'; avgKategori = 'Baik'; }
  else if (numAvg >= 65) { avgGrade = 'C'; avgKategori = 'Cukup'; }
  else if (numAvg >= 55) { avgGrade = 'D'; avgKategori = 'Kurang'; }

  // Admin tidak memerlukan tombol edit nilai (hanya pengawasan/monitoring)
  const isSupervisor = (role === 'supervisor');

  return `
    <div class="page-header">
      <div class="page-title-group">
        <h2>Dashboard Sistem Informasi Penilaian Kinerja</h2>
        <p>PT ISS Indonesia &bull; Unit Penempatan: Pemerintah Kota Tangerang Selatan</p>
      </div>
    </div>

    <!-- Statistik Ringkas -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Total Karyawan CS</span>
          <span class="stat-icon">${NAV_ICONS.users}</span>
        </div>
        <div class="stat-value">${totalKaryawan}</div>
        <div class="stat-desc">Area Penempatan PEMDA Tangsel</div>
      </div>

      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Penilaian Selesai</span>
          <span class="stat-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg></span>
        </div>
        <div class="stat-value">${finalCount} <span style="font-size:1rem;color:var(--text-muted)">/ ${totalKaryawan}</span></div>
        <div class="stat-desc">${draftCount} data berstatus DRAFT</div>
      </div>

      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Rata-Rata Nilai</span>
          <span class="stat-icon"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg></span>
        </div>
        <div class="stat-value">${avgScore}</div>
        <div class="stat-desc">Predikat: <strong>${avgKategori} (Grade ${avgGrade})</strong></div>
      </div>

      <div class="stat-card">
        <div class="stat-header">
          <span class="stat-label">Periode Terpilih</span>
          <span class="stat-icon">${NAV_ICONS.periode}</span>
        </div>
        <div class="stat-value" style="font-size:1.25rem">${currentPeriode.nama.replace('Periode ', '')}</div>
        <div class="stat-desc">
          <span class="badge ${currentPeriode.status === 'Aktif' ? 'badge-success' : 'badge-subtle'}">
            ${currentPeriode.status === 'Aktif' ? 'Siklus Berjalan' : 'Siklus Selesai'}
          </span>
        </div>
      </div>
    </div>

    <!-- Panel Rekapitulasi Nilai Karyawan -->
    <div class="panel">
      <div class="panel-header" style="flex-wrap: wrap; gap: 12px;">
        <div class="panel-title">
          <span>Rekapitulasi Nilai Kinerja Petugas Cleaning Service</span>
        </div>
        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
          <span id="rekap-count-badge" class="panel-badge" style="font-weight: 700; color: var(--iss-navy);">
            Menampilkan ${totalKaryawan} dari ${totalKaryawan} Karyawan
          </span>
        </div>
      </div>

      <!-- Toolbar Filter & Pencarian -->
      <div class="dashboard-filter-toolbar" style="display: flex; justify-content: space-between; align-items: center; gap: 14px; margin-bottom: 18px; flex-wrap: wrap; background: linear-gradient(135deg, #f0f6fc 0%, #e6f0fa 100%); padding: 12px 16px; border-radius: var(--radius-md); border: 1px solid var(--border-color);">
        <!-- Input Pencarian Nama Karyawan / NIK / Gedung -->
        <div style="position: relative; flex: 1; min-width: 260px;">
          <span style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); display: flex; align-items: center; pointer-events: none; color: #94a3b8;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></span>
          <input 
            type="text" 
            id="dashboard-search-karyawan" 
            class="form-input" 
            placeholder="Cari nama karyawan atau NIK ISS..." 
            oninput="handleSearchDashboardKaryawan(this.value)"
            style="padding-left: 36px; height: 38px; font-size: 0.85rem;"
          >
        </div>

        <!-- Pilihan Periode Bulan -->
        <div style="display: flex; align-items: center; gap: 8px;">
          <label for="dashboard-select-periode" style="font-size: 0.82rem; font-weight: 700; color: var(--text-secondary); white-space: nowrap;">
            Pilih Periode:
          </label>
          <select 
            id="dashboard-select-periode" 
            class="form-input" 
            style="width: auto; height: 38px; font-weight: 700; font-size: 0.84rem; border-color: var(--iss-navy); cursor: pointer;" 
            onchange="handleSelectPeriodeDashboard(this.value)"
          >
            ${db.periode.map(per => `
              <option value="${per.id}" ${per.id === currentPeriodeId ? 'selected' : ''}>
                ${per.nama} ${per.status === 'Aktif' ? '(Berjalan)' : '(Selesai)'}
              </option>
            `).join('')}
          </select>
        </div>
      </div>

      <!-- Tabel Semua 34 Karyawan -->
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 50px;">No</th>
              <th>NIK ISS</th>
              <th>Nama Karyawan</th>
              <th>Disiplin (20%)</th>
              <th>Kualitas (35%)</th>
              <th>Tgg Jwb (25%)</th>
              <th>Kerjasama (20%)</th>
              <th>Nilai Akhir</th>
              <th>Grade</th>
              <th>Status</th>
              ${isSupervisor ? '<th style="text-align:center">Aksi</th>' : ''}
            </tr>
          </thead>
          <tbody id="dashboard-rekap-tbody">
            ${getSortedKaryawan(db).map((k, idx) => {
              const p = periodePenilaian.find(item => item.karyawanId === k.id);
              if (p) {
                return `
                  <tr data-nama="${k.nama.toLowerCase()}" data-nik="${k.nik.toLowerCase()}" >
                    <td>${idx + 1}</td>
                    <td><code>${k.nik}</code></td>
                    <td><strong>${k.nama}</strong></td>
                    <td>${p.skorDisiplin}</td>
                    <td>${p.skorKualitas}</td>
                    <td>${p.skorTanggungJawab}</td>
                    <td>${p.skorKerjasama}</td>
                    <td><strong style="color:var(--iss-navy);font-size:0.95rem">${p.nilaiAkhir.toFixed(2)}</strong></td>
                    <td><span class="grade-badge grade-${p.grade}">${p.grade}</span></td>
                    <td>
                      ${p.status === 'FINAL' 
                        ? '<span class="badge badge-success">FINAL</span>' 
                        : '<span class="badge badge-warning">DRAFT</span>'}
                    </td>
                    ${isSupervisor ? `
                      <td style="text-align:center">
                        <button class="btn btn-sm btn-outline" onclick="openEditPenilaianModal(${p.id})" title="Edit Nilai Karyawan" style="padding: 4px 10px; font-size: 0.76rem; font-weight: 600;">
                          Edit
                        </button>
                      </td>
                    ` : ''}
                  </tr>
                `;
              } else {
                return `
                  <tr data-nama="${k.nama.toLowerCase()}" data-nik="${k.nik.toLowerCase()}" >
                    <td>${idx + 1}</td>
                    <td><code>${k.nik}</code></td>
                    <td><strong>${k.nama}</strong></td>
                    <td style="color:var(--text-dim)">-</td>
                    <td style="color:var(--text-dim)">-</td>
                    <td style="color:var(--text-dim)">-</td>
                    <td style="color:var(--text-dim)">-</td>
                    <td style="color:var(--text-dim)">-</td>
                    <td style="color:var(--text-dim)">-</td>
                    <td><span class="badge" style="background:#f1f5f9;color:#64748b">Belum Dinilai</span></td>
                    ${isSupervisor ? `
                      <td style="text-align:center">
                        <button class="btn btn-sm btn-primary" onclick="switchTab('spv-input')" title="Beri Penilaian" style="padding: 4px 10px; font-size: 0.76rem; font-weight: 600;">
                          Nilai
                        </button>
                      </td>
                    ` : ''}
                  </tr>
                `;
              }
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ==========================================================================
// 2. KELOLA PENGGUNA (ADMIN)
// ==========================================================================
function renderAdminUsersView(db) {
  return `
    <div class="page-header">
      <div class="page-title-group">
        <h2>Kelola Data Pengguna Sistem</h2>
        <p>Pengaturan akun akses Administrator, Supervisor Operasional, dan Seluruh Petugas Cleaning Service</p>
      </div>
      <div>
        <button class="btn btn-primary btn-sm" onclick="openAddUserModal()">+ Tambah Pengguna Baru</button>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header" style="flex-wrap: wrap; gap: 12px;">
        <div class="panel-title">Daftar Akun Pengguna Terdaftar</div>
        <span id="user-count-badge" class="panel-badge">${db.users.length} Akun Terdaftar</span>
      </div>

      <!-- Toolbar Pencarian Pengguna -->
      <div style="margin-bottom: 18px;">
        <div style="position: relative; max-width: 400px;">
          <span style="position: absolute; left: 12px; top: 50%; transform: translateY(-50%); display: flex; align-items: center; pointer-events: none; color: #94a3b8;"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg></span>
          <input 
            type="text" 
            id="user-search-input" 
            class="form-input" 
            placeholder="Cari nama pengguna, NIK / username, peran..." 
            oninput="handleSearchUsers(this.value)"
            style="padding-left: 36px; height: 38px; font-size: 0.85rem;"
          >
        </div>
      </div>

      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 50px;">No</th>
              <th>Username / NIK</th>
              <th>Nama Lengkap</th>
              <th>Jabatan &amp; Hak Akses</th>
              <th>Status Karyawan</th>
              <th>Kata Sandi</th>
              <th style="text-align: center;">Aksi</th>
            </tr>
          </thead>
          <tbody id="user-table-tbody">
            ${getSortedUsers(db).map((u, idx) => {
              const roleDisplay = getRoleDisplayLabel(u.role);
              return `
              <tr data-nama="${escapeHtml((u.nama || '').toLowerCase())}" data-user="${escapeHtml((u.username || '').toLowerCase())}" data-role="${escapeHtml((u.role + ' ' + roleDisplay).toLowerCase())}">
                <td>${idx + 1}</td>
                <td><code>${escapeHtml(u.username)}</code></td>
                <td><strong>${escapeHtml(u.nama)}</strong></td>
                <td>
                  <span class="role-tag role-${u.role}">${roleDisplay}</span>
                </td>
                <td>
                  <span class="badge ${u.status === 'Tetap' ? 'badge-success' : 'badge-warning'}">
                    ${u.status || 'Tetap'}
                  </span>
                </td>
                <td>
                  <span style="display:inline-flex; align-items:center; gap:6px;">
                    <code id="pw-mask-${u.id}" data-shown="0" data-pw="${escapeHtml(u.password || u.nik || '')}" style="background: #f1f5f9; padding: 2px 6px; border-radius: 4px; font-size: 0.8rem;">••••••••</code>
                    <button type="button" onclick="toggleTablePasswordMask(${u.id})" title="Lihat / Sembunyikan Sandi" style="border:none; background:none; color:var(--iss-navy); font-size:0.72rem; font-weight:600; cursor:pointer; padding:0;">Lihat</button>
                  </span>
                </td>
                <td style="text-align: center; white-space: nowrap;">
                  <button class="btn btn-outline btn-sm" onclick="openEditUserModal(${u.id})" title="Edit Data & Status Pengguna" style="padding: 4px 8px; font-size: 0.76rem; font-weight: 600;">
                    Edit
                  </button>
                  <button class="btn btn-outline btn-sm" onclick="promptChangeUserPassword(${u.id})" title="Ubah Kata Sandi" style="padding: 4px 8px; font-size: 0.76rem; font-weight: 600; margin-left: 4px;">
                    Sandi
                  </button>
                  ${u.role !== 'admin' ? `
                    <button class="btn btn-outline btn-sm" onclick="deleteUser(${u.id})" title="Hapus Pengguna" style="padding: 4px 8px; font-size: 0.76rem; color: var(--danger); border-color: #fecaca; margin-left: 4px;">
                      Hapus
                    </button>
                  ` : ''}
                </td>
              </tr>
            `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ==========================================================================
// 3. KELOLA KARYAWAN CS (ADMIN)
// ==========================================================================
function renderAdminKaryawanView(db) {
  return `
    <div class="page-header">
      <div class="page-title-group">
        <h2>Data 41 Karyawan Cleaning Service</h2>
        <p>Master Data Petugas Kebersihan PT ISS Indonesia Area Unit Pemda Tangerang Selatan</p>
      </div>
      <div>
        <button class="btn btn-primary btn-sm" onclick="openAddKaryawanModal()">+ Tambah Karyawan Baru</button>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">Daftar Petugas Kebersihan PT ISS</div>
        <span class="panel-badge">${db.karyawan.length} Petugas</span>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 50px;">No</th>
              <th>NIK ISS</th>
              <th>Nama Petugas</th>
              <th>Jabatan</th>
              <th>Status Karyawan</th>
              <th style="text-align: center;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${getSortedKaryawan(db).map((k, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td><code>${k.nik}</code></td>
                <td><strong>${k.nama}</strong></td>
                <td>${k.jabatan || 'Cleaner'}</td>
                <td>
                  <span class="badge ${k.status === 'Tetap' ? 'badge-success' : 'badge-warning'}">
                    ${k.status || 'Tetap'}
                  </span>
                </td>
                <td style="text-align: center;">
                  <button class="btn btn-outline btn-sm" onclick="openEditKaryawanStatusModal(${k.id})" style="padding: 4px 10px; font-size: 0.76rem; font-weight: 600;">
                    Edit Status
                  </button>
                  <button class="btn btn-outline btn-sm" onclick="hapusKaryawan(${k.id})" style="padding: 4px 10px; font-size: 0.76rem; color: var(--danger); border-color: #fecaca; margin-left: 4px;">
                    Hapus
                  </button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ==========================================================================
// 4. SKALA & BOBOT ASPEK (ADMIN)
// ==========================================================================
function renderAdminBobotView(db) {
  const b = db.bobotAspek;
  const total = (b.disiplin + b.kualitas + b.tanggungJawab + b.kerjasama) * 100;

  return `
    <div class="page-header">
      <div class="page-title-group">
        <h2>Skala &amp; Bobot Aspek Penilaian</h2>
        <p>Parameter resmi pembobotan indikator penilaian kinerja PT ISS Indonesia</p>
      </div>
    </div>

    <div class="scoring-grid">
      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">4 Aspek Penilaian Kinerja</div>
          <span class="panel-badge">Total Bobot: ${total.toFixed(0)}%</span>
        </div>
        <form onsubmit="handleSaveBobot(event)">
          <div class="criteria-group">
            <div class="criteria-header">
              <div class="criteria-title">1. Disiplin Kerja (Kehadiran &amp; APD)</div>
              <span class="weight-tag">Bobot: ${(b.disiplin * 100).toFixed(0)}%</span>
            </div>
            <input type="number" id="bobot-disiplin" class="form-input" value="${(b.disiplin * 100)}" min="5" max="100" required>
          </div>

          <div class="criteria-group">
            <div class="criteria-header">
              <div class="criteria-title">2. Kualitas Kerja (Kebersihan Area &amp; Sanitasi)</div>
              <span class="weight-tag">Bobot: ${(b.kualitas * 100).toFixed(0)}%</span>
            </div>
            <input type="number" id="bobot-kualitas" class="form-input" value="${(b.kualitas * 100)}" min="5" max="100" required>
          </div>

          <div class="criteria-group">
            <div class="criteria-header">
              <div class="criteria-title">3. Tanggung Jawab &amp; Sikap (SOP Chemical)</div>
              <span class="weight-tag">Bobot: ${(b.tanggungJawab * 100).toFixed(0)}%</span>
            </div>
            <input type="number" id="bobot-tanggung" class="form-input" value="${(b.tanggungJawab * 100)}" min="5" max="100" required>
          </div>

          <div class="criteria-group">
            <div class="criteria-header">
              <div class="criteria-title">4. Kerjasama Tim (Koordinasi &amp; Komunikasi)</div>
              <span class="weight-tag">Bobot: ${(b.kerjasama * 100).toFixed(0)}%</span>
            </div>
            <input type="number" id="bobot-kerjasama" class="form-input" value="${(b.kerjasama * 100)}" min="5" max="100" required>
          </div>

          <button type="submit" class="btn btn-primary btn-block">Simpan Pengaturan Bobot</button>
        </form>
      </div>

      <div class="panel">
        <div class="panel-header">
          <div class="panel-title">Tabel Skala Nilai &amp; Predikat</div>
        </div>
        <table class="data-table">
          <thead>
            <tr><th>Grade</th><th>Rentang Nilai</th><th>Predikat</th></tr>
          </thead>
          <tbody>
            <tr><td><span class="grade-badge grade-A">A</span></td><td>85.00 - 100.00</td><td>Sangat Baik</td></tr>
            <tr><td><span class="grade-badge grade-B">B</span></td><td>75.00 - 84.99</td><td>Baik</td></tr>
            <tr><td><span class="grade-badge grade-C">C</span></td><td>65.00 - 74.99</td><td>Cukup</td></tr>
            <tr><td><span class="grade-badge grade-D">D</span></td><td>55.00 - 64.99</td><td>Kurang</td></tr>
            <tr><td><span class="grade-badge grade-E">E</span></td><td>&lt; 55.00</td><td>Sangat Kurang</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function handleSaveBobot(e) {
  e.preventDefault();
  const d = Number(document.getElementById('bobot-disiplin').value);
  const k = Number(document.getElementById('bobot-kualitas').value);
  const t = Number(document.getElementById('bobot-tanggung').value);
  const c = Number(document.getElementById('bobot-kerjasama').value);

  if ((d + k + t + c) !== 100) {
    alert(`Total penjumlahan bobot harus 100%! (Saat ini: ${d + k + t + c}%)`);
    return;
  }

  const db = getDb();
  db.bobotAspek = {
    disiplin: d / 100,
    kualitas: k / 100,
    tanggungJawab: t / 100,
    kerjasama: c / 100
  };
  saveDb(db);
  showToast('Pengaturan bobot berhasil diperbarui!', 'success');
  renderContent();
}

// ==========================================================================
// 5. PERIODE EVALUASI (ADMIN)
// ==========================================================================
function renderAdminPeriodeView(db) {
  return `
    <div class="page-header">
      <div class="page-title-group">
        <h2>Periode Penilaian Kinerja</h2>
        <p>Pengaturan siklus evaluasi bulanan petugas kebersihan PT ISS Indonesia</p>
      </div>
      <div>
        <button class="btn btn-primary btn-sm" onclick="openTambahPeriodeModal()">+ Buka Periode Baru</button>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header">
        <div class="panel-title">Daftar Siklus Periode Penilaian</div>
        <span class="panel-badge">${db.periode.length} Periode Terdata</span>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th>No</th>
              <th>Kode</th>
              <th>Nama Periode</th>
              <th>Tanggal Mulai</th>
              <th>Tanggal Selesai</th>
              <th>Status</th>
              <th style="text-align: center;">Aksi</th>
            </tr>
          </thead>
          <tbody>
            ${db.periode.map((p, idx) => `
              <tr>
                <td>${idx + 1}</td>
                <td><code>${p.kode}</code></td>
                <td><strong>${p.nama}</strong></td>
                <td>${p.tglMulai}</td>
                <td>${p.tglSelesai}</td>
                <td>
                  ${p.status === 'Aktif' 
                    ? '<span class="badge badge-success">Aktif / Berjalan</span>' 
                    : '<span class="badge badge-warning">Selesai / Ditutup</span>'}
                </td>
                <td style="text-align: center; white-space: nowrap;">
                  ${p.status === 'Aktif' 
                    ? `<button class="btn btn-outline btn-sm" onclick="toggleStatusPeriode(${p.id})" style="padding: 4px 8px; font-size: 0.76rem; font-weight: 600;">Tutup Periode</button>` 
                    : `<button class="btn btn-outline btn-sm" onclick="toggleStatusPeriode(${p.id})" style="padding: 4px 8px; font-size: 0.76rem; font-weight: 600; color: var(--success); border-color: #bbf7d0;">Aktifkan</button>`}
                  <button class="btn btn-outline btn-sm" onclick="hapusPeriode(${p.id})" title="Hapus Periode" style="padding: 4px 8px; font-size: 0.76rem; color: var(--danger); border-color: #fecaca; margin-left: 4px;">
                    Hapus
                  </button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

// ==========================================================================
// 6. INPUT PENILAIAN DENGAN LIVE CALCULATOR (SUPERVISOR)
// ==========================================================================
function renderSpvInputView(db) {
  const currentPeriodeId = Number(db.selectedPeriodeId || 1);
  return `
    <div class="page-header">
      <div class="page-title-group">
        <h2>Input Penilaian Kinerja Karyawan</h2>
        <p>Supervisor: SAYUTI &bull; Rumus: <code>Nilai Akhir = Σ(Skor × Bobot)</code></p>
      </div>
    </div>

    <div class="scoring-grid">
      <div>
        <div class="panel">
          <div class="form-group">
            <label class="form-label">Pilih Karyawan Cleaning Service</label>
            <select id="select-karyawan" class="form-input">
              ${getSortedKaryawan(db).map(k => `
                <option value="${k.id}">${k.nama} (${k.nik}) &bull; ${k.jabatan || 'Cleaner'}</option>
              `).join('')}
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Periode Evaluasi</label>
            <select id="spv-select-periode" class="form-input">
              ${db.periode.map(p => `
                <option value="${p.id}" ${p.id === currentPeriodeId ? 'selected' : ''}>
                  ${p.nama} ${p.status === 'Aktif' ? '(Aktif / Berjalan)' : '(Selesai)'}
                </option>
              `).join('')}
            </select>
          </div>
        </div>

        <div class="criteria-group">
          <div class="criteria-header">
            <div class="criteria-title">1. Disiplin Kerja (Kehadiran &amp; APD)</div>
            <span class="weight-tag">Bobot: ${(db.bobotAspek.disiplin * 100).toFixed(0)}%</span>
          </div>
          <div class="item-slider-row">
            <div class="item-meta">
              <span class="item-name">Kehadiran, Ketepatan Apel Pagi, &amp; Seragam Lengkap</span>
              <span class="item-score-val" id="val-disiplin">85</span>
            </div>
            <input type="range" id="slider-disiplin" class="slider-control" min="0" max="100" value="85">
          </div>
        </div>

        <div class="criteria-group">
          <div class="criteria-header">
            <div class="criteria-title">2. Kualitas Kerja (Kebersihan Area &amp; Sanitasi)</div>
            <span class="weight-tag">Bobot: ${(db.bobotAspek.kualitas * 100).toFixed(0)}%</span>
          </div>
          <div class="item-slider-row">
            <div class="item-meta">
              <span class="item-name">Kebersihan Ruang Kerja, Toilet, Penanganan Komplain</span>
              <span class="item-score-val" id="val-kualitas">88</span>
            </div>
            <input type="range" id="slider-kualitas" class="slider-control" min="0" max="100" value="88">
          </div>
        </div>

        <div class="criteria-group">
          <div class="criteria-header">
            <div class="criteria-title">3. Tanggung Jawab &amp; Sikap (SOP Chemical)</div>
            <span class="weight-tag">Bobot: ${(db.bobotAspek.tanggungJawab * 100).toFixed(0)}%</span>
          </div>
          <div class="item-slider-row">
            <div class="item-meta">
              <span class="item-name">Inisiatif Kerja, Etika Kesopanan, Kepatuhan SOP Kimia</span>
              <span class="item-score-val" id="val-tanggung">82</span>
            </div>
            <input type="range" id="slider-tanggung" class="slider-control" min="0" max="100" value="82">
          </div>
        </div>

        <div class="criteria-group">
          <div class="criteria-header">
            <div class="criteria-title">4. Kerjasama Tim (Koordinasi &amp; Back-up)</div>
            <span class="weight-tag">Bobot: ${(db.bobotAspek.kerjasama * 100).toFixed(0)}%</span>
          </div>
          <div class="item-slider-row">
            <div class="item-meta">
              <span class="item-name">Kerjasama Rekan Kerja &amp; Respon Arahan Supervisor</span>
              <span class="item-score-val" id="val-kerjasama">85</span>
            </div>
            <input type="range" id="slider-kerjasama" class="slider-control" min="0" max="100" value="85">
          </div>
        </div>

        <div class="panel">
          <label class="form-label">Catatan Evaluasi &amp; Masukan Supervisor</label>
          <textarea id="catatan-spv" class="form-input" rows="3" placeholder="Tuliskan catatan apresiasi atau evaluasi kinerja..."></textarea>
          
          <div style="display:flex; gap:10px; margin-top:16px;">
            <button class="btn btn-outline" style="flex:1" onclick="simpanPenilaian('DRAFT')">Simpan DRAFT</button>
            <button class="btn btn-primary" style="flex:1" onclick="simpanPenilaian('FINAL')">Simpan &amp; Finalisasi</button>
          </div>
        </div>
      </div>

      <!-- Live Calculation Card -->
      <div>
        <div class="calculator-card">
          <div class="calc-title">Kalkulator Nilai Otomatis</div>
          <div class="score-display-box">
            <div class="final-score-number" id="live-nilai-akhir">86.05</div>
            <div class="final-grade-badge grade-A" id="live-grade-badge">PREDIKAT: SANGAT BAIK (A)</div>
          </div>

          <ul class="breakdown-list">
            <li class="breakdown-item">
              <span class="label">Disiplin (${(db.bobotAspek.disiplin * 100)}%):</span>
              <span class="val" id="bd-disiplin">17.00 poin</span>
            </li>
            <li class="breakdown-item">
              <span class="label">Kualitas (${(db.bobotAspek.kualitas * 100)}%):</span>
              <span class="val" id="bd-kualitas">30.80 poin</span>
            </li>
            <li class="breakdown-item">
              <span class="label">Tanggung Jawab (${(db.bobotAspek.tanggungJawab * 100)}%):</span>
              <span class="val" id="bd-tanggung">20.50 poin</span>
            </li>
            <li class="breakdown-item">
              <span class="label">Kerjasama (${(db.bobotAspek.kerjasama * 100)}%):</span>
              <span class="val" id="bd-kerjasama">17.00 poin</span>
            </li>
          </ul>

          <div style="font-size:0.75rem; color:var(--text-muted); text-align:center;">
            Nilai dan predikat dihitung seketika berdasarkan bobot resmi PT ISS.
          </div>
        </div>
      </div>
    </div>
  `;
}

function attachLiveCalculatorListeners() {
  const sD = document.getElementById('slider-disiplin');
  const sK = document.getElementById('slider-kualitas');
  const sT = document.getElementById('slider-tanggung');
  const sC = document.getElementById('slider-kerjasama');

  if (!sD) return;

  const update = () => {
    const db = getDb();
    const dVal = Number(sD.value);
    const kVal = Number(sK.value);
    const tVal = Number(sT.value);
    const cVal = Number(sC.value);

    document.getElementById('val-disiplin').innerText = dVal;
    document.getElementById('val-kualitas').innerText = kVal;
    document.getElementById('val-tanggung').innerText = tVal;
    document.getElementById('val-kerjasama').innerText = cVal;

    const res = hitungNilaiDanGrade(dVal, kVal, tVal, cVal, db.bobotAspek);

    document.getElementById('live-nilai-akhir').innerText = res.nilaiAkhir.toFixed(2);
    
    const badge = document.getElementById('live-grade-badge');
    badge.className = `final-grade-badge grade-${res.grade}`;
    badge.innerText = `PREDIKAT: ${res.kategori.toUpperCase()} (${res.grade})`;

    document.getElementById('bd-disiplin').innerText = (dVal * db.bobotAspek.disiplin).toFixed(2) + ' poin';
    document.getElementById('bd-kualitas').innerText = (kVal * db.bobotAspek.kualitas).toFixed(2) + ' poin';
    document.getElementById('bd-tanggung').innerText = (tVal * db.bobotAspek.tanggungJawab).toFixed(2) + ' poin';
    document.getElementById('bd-kerjasama').innerText = (cVal * db.bobotAspek.kerjasama).toFixed(2) + ' poin';
  };

  [sD, sK, sT, sC].forEach(slider => slider.addEventListener('input', update));
  update();
}

function simpanPenilaian(targetStatus) {
  const db = getDb();
  const kId = Number(document.getElementById('select-karyawan').value);
  const targetPeriodeId = document.getElementById('spv-select-periode')
    ? Number(document.getElementById('spv-select-periode').value)
    : (db.selectedPeriodeId || 1);
  const sD = Number(document.getElementById('slider-disiplin').value);
  const sK = Number(document.getElementById('slider-kualitas').value);
  const sT = Number(document.getElementById('slider-tanggung').value);
  const sC = Number(document.getElementById('slider-kerjasama').value);
  const catatan = document.getElementById('catatan-spv').value.trim();

  const calc = hitungNilaiDanGrade(sD, sK, sT, sC, db.bobotAspek);

  let existing = db.penilaian.find(p => p.karyawanId === kId && p.periodeId === targetPeriodeId);
  const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
  const todayStr = new Date().toISOString().substring(0, 10);

  if (existing) {
    existing.skorDisiplin = sD;
    existing.skorKualitas = sK;
    existing.skorTanggungJawab = sT;
    existing.skorKerjasama = sC;
    existing.nilaiAkhir = calc.nilaiAkhir;
    existing.grade = calc.grade;
    existing.kategori = calc.kategori;
    existing.status = targetStatus;
    if (catatan) existing.catatanSpv = catatan;
    if (targetStatus === 'FINAL') existing.tglFinalisasi = nowStr;
  } else {
    db.penilaian.push({
      id: db.penilaian.length > 0 ? Math.max(...db.penilaian.map(p => p.id)) + 1 : 1,
      karyawanId: kId,
      periodeId: targetPeriodeId,
      skorDisiplin: sD,
      skorKualitas: sK,
      skorTanggungJawab: sT,
      skorKerjasama: sC,
      nilaiAkhir: calc.nilaiAkhir,
      grade: calc.grade,
      kategori: calc.kategori,
      status: targetStatus,
      catatanSpv: catatan || 'Kinerja baik, pertahankan kebersihan area.',
      tglPenilaian: todayStr,
      tglFinalisasi: targetStatus === 'FINAL' ? nowStr : null,
      feedbackKaryawan: null,
      tglFeedback: null
    });
  }

  saveDb(db);
  showToast(`Penilaian disimpan dengan status: ${targetStatus}`, 'success');
  switchTab(targetStatus === 'FINAL' ? 'spv-finalisasi' : 'dashboard');
}

// ==========================================================================
// 7. REVIEW & FINALISASI (SUPERVISOR)
// ==========================================================================
function renderSpvFinalisasiView(db) {
  const currentUser = db.currentUser || {};
  const isSupervisor = (currentUser.role === 'supervisor');
  const totalFeedback = db.penilaian.filter(p => p.feedbackKaryawan).length;
  const sortedPenilaian = [...(db.penilaian || [])].sort((a, b) => {
    const pDiff = (a.periodeId || 0) - (b.periodeId || 0);
    if (pDiff !== 0) return pDiff;
    const kA = (db.karyawan || []).find(item => item.id === a.karyawanId) || {};
    const kB = (db.karyawan || []).find(item => item.id === b.karyawanId) || {};
    return compareByJabatanDanNama(kA, kB);
  });

  return `
    <div class="page-header">
      <div class="page-title-group">
        <h2>Review &amp; Finalisasi Penilaian</h2>
        <p>Verifikasi nilai kinerja, pantau respon tanggapan karyawan, dan kunci status evaluasi</p>
      </div>
      <div>
        <span class="badge badge-info" style="font-size: 0.8rem; padding: 6px 12px; font-weight: 700;">
          ${totalFeedback} dari ${db.penilaian.length} Karyawan Telah Merespon
        </span>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header" style="display:flex; justify-content:space-between; align-items:center;">
        <div class="panel-title">Daftar Evaluasi Kinerja &amp; Tanggapan Tim Cleaning Service</div>
        <span class="panel-badge" style="font-weight: 600; color: var(--iss-navy);">
          Akses: ${currentUser.role === 'admin' ? 'Administrator (Pengawasan)' : 'Supervisor (SAYUTI)'}
        </span>
      </div>
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              <th style="width: 35px;">No</th>
              <th style="width: 90px;">NIK ISS</th>
              <th style="width: 170px;">Nama Petugas</th>
              <th style="width: 75px;">Nilai Akhir</th>
              <th style="width: 55px;">Grade</th>
              <th style="min-width: 170px;">Catatan Supervisor</th>
              <th style="min-width: 250px;">Tanggapan Karyawan</th>
              <th style="width: 75px;">Status</th>
              <th style="text-align: center; width: 120px;">Aksi Penguncian</th>
            </tr>
          </thead>
          <tbody>
            ${sortedPenilaian.map((p, idx) => {
              const k = db.karyawan.find(item => item.id === p.karyawanId) || {};
              return `
                <tr>
                  <td>${idx + 1}</td>
                  <td><code>${k.nik || '-'}</code></td>
                  <td><strong>${k.nama || '-'}</strong></td>
                  <td><strong style="color:var(--iss-navy);font-size:0.98rem">${p.nilaiAkhir.toFixed(2)}</strong></td>
                  <td><span class="grade-badge grade-${p.grade}">${p.grade}</span></td>
                  <td style="max-width:200px;font-size:0.8rem;color:var(--text-secondary);line-height:1.4;">
                    ${p.catatanSpv || '-'}
                  </td>
                  <td style="max-width:270px;font-size:0.8rem;line-height:1.4;">
                    ${p.feedbackKaryawan ? `
                      <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; padding: 6px 9px;">
                        <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 3px; gap: 6px;">
                          <span class="badge badge-success" style="font-size: 0.68rem; padding: 1px 6px;">Sudah Merespon</span>
                          <span style="font-size: 0.68rem; color: #64748b;">${p.tglFeedback ? p.tglFeedback.substring(0, 10) : ''}</span>
                        </div>
                        <div style="color: #166534; font-style: italic; font-weight: 500;">
                          "${escapeHtml(p.feedbackKaryawan)}"
                        </div>
                      </div>
                    ` : `
                      <span class="badge" style="background: #f1f5f9; color: #64748b; font-size: 0.72rem; padding: 3px 8px;">
                        Belum ada tanggapan
                      </span>
                    `}
                  </td>
                  <td>
                    ${p.status === 'FINAL' 
                      ? '<span class="badge badge-success">FINAL</span>' 
                      : '<span class="badge badge-warning">DRAFT</span>'}
                  </td>
                  <td style="text-align: center;">
                    ${p.status === 'FINAL'
                      ? `<button class="btn btn-outline btn-sm" disabled style="opacity:0.6; padding: 4px 8px; font-size: 0.75rem;">✓ Terkunci</button>`
                      : (isSupervisor 
                          ? `<button class="btn btn-success btn-sm" onclick="finalisasiSatuPenilaian(${p.id})" style="padding: 4px 10px; font-size: 0.75rem; font-weight: 700;">Kunci Nilai</button>`
                          : `<span class="badge badge-subtle" style="font-size:0.72rem;">Khusus SPV</span>`
                        )
                    }
                  </td>
                </tr>
              `;
            }).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

function finalisasiSatuPenilaian(id) {
  const db = getDb();
  const p = db.penilaian.find(item => item.id === id);
  if (p) {
    p.status = 'FINAL';
    p.tglFinalisasi = '2026-10-17 11:30:00';
    saveDb(db);
    showToast(`Penilaian ID #${id} berhasil di-FINALISASI!`, 'success');
    renderContent();
  }
}

// ==========================================================================
// 8. REKAPITULASI & CETAK LAPORAN (ADMIN & SUPERVISOR)
// ==========================================================================
function renderLaporanView(db) {
  const currentLaporanPeriodeId = Number(db.laporanPeriodeId || db.selectedPeriodeId || (db.periode[0] ? db.periode[0].id : 1));
  const activePeriode = db.periode.find(p => p.id === currentLaporanPeriodeId) || db.periode[0] || { nama: 'Periode Berjalan', kode: 'PER-2026-10', tglSelesai: '2026-10-31' };
  const tglCetakSekarang = formatTanggalSekarangIndo();

  return `
    <div class="page-header no-print">
      <div class="page-title-group">
        <h2>Rekapitulasi &amp; Cetak Laporan Kinerja</h2>
        <p>Laporan Resmi Evaluasi Kinerja Cleaning Service PT ISS Indonesia Area PEMDA Tangerang Selatan</p>
      </div>
      <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
        <div style="display: flex; align-items: center; gap: 8px; background: white; padding: 6px 14px; border: 1px solid var(--border-color); border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.05);">
          <span style="font-size: 0.85rem; font-weight: 600; color: var(--iss-navy);">Pilih Periode Laporan:</span>
          <select id="laporan-select-periode" class="form-input" style="padding: 4px 10px; font-size: 0.85rem; border: 1px solid #cbd5e1; border-radius: 6px; cursor: pointer; font-weight: 600; color: var(--iss-navy);" onchange="handleSelectPeriodeLaporan(this.value)">
            ${db.periode.map(p => `
              <option value="${p.id}" ${p.id === currentLaporanPeriodeId ? 'selected' : ''}>
                ${p.nama} ${p.status === 'Aktif' ? '(Aktif / Berjalan)' : '(Selesai / Ditutup)'}
              </option>
            `).join('')}
          </select>
        </div>
        <!-- Tombol Tunggal Rapi: Cetak / Unduh dengan Pilihan Dropdown -->
        <div class="dropdown-export-wrapper" style="position: relative; display: inline-block;">
          <button type="button" class="btn btn-primary btn-sm" id="btn-export-dropdown" onclick="toggleExportDropdown(event)" style="display: inline-flex; align-items: center; gap: 7px; padding: 7px 16px; font-weight: 700; border-radius: 8px;" title="Klik untuk melihat pilihan format cetak & unduh">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
            <span>Cetak / Unduh</span>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="margin-left: 2px;"><polyline points="6 9 12 15 18 9"></polyline></svg>
          </button>

          <div class="export-dropdown-menu" id="export-dropdown-menu">
            <div style="font-size: 0.70rem; font-weight: 700; color: #64748b; padding: 6px 10px; text-transform: uppercase; letter-spacing: 0.5px; border-bottom: 1px solid #f1f5f9; margin-bottom: 4px;">
              Pilihan Format Dokumen
            </div>

            <button type="button" class="export-dropdown-item" onclick="executeExport('pdf')">
              <span class="icon-wrap" style="color: #00004C; background: #e0f2fe;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 6 2 18 2 18 9"></polyline><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path><rect x="6" y="14" width="12" height="8"></rect></svg>
              </span>
              <div style="text-align: left;">
                <div style="font-weight: 700; font-size: 0.85rem; color: #0F172A;">Cetak / PDF</div>
                <div style="font-size: 0.72rem; color: #64748B;">Format Cetak Resmi &amp; PDF</div>
              </div>
            </button>

            <button type="button" class="export-dropdown-item" onclick="executeExport('excel')">
              <span class="icon-wrap" style="color: #15803D; background: #dcfce7;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="9" x2="21" y2="9"></line><line x1="9" y1="21" x2="9" y2="9"></line></svg>
              </span>
              <div style="text-align: left;">
                <div style="font-weight: 700; font-size: 0.85rem; color: #0F172A;">Excel (.xlsx)</div>
                <div style="font-size: 0.72rem; color: #64748B;">Spreadsheet Resmi (HP &amp; Desktop)</div>
              </div>
            </button>

            <button type="button" class="export-dropdown-item" onclick="executeExport('word')">
              <span class="icon-wrap" style="color: #1D4ED8; background: #dbeafe;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>
              </span>
              <div style="text-align: left;">
                <div style="font-weight: 700; font-size: 0.85rem; color: #0F172A;">Dokumen Word (.doc)</div>
                <div style="font-size: 0.72rem; color: #64748B;">Dokumen Microsoft Word</div>
              </div>
            </button>

            <button type="button" class="export-dropdown-item" onclick="executeExport('gambar')">
              <span class="icon-wrap" style="color: #7C3AED; background: #f3e8ff;">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
              </span>
              <div style="text-align: left;">
                <div style="font-weight: 700; font-size: 0.85rem; color: #0F172A;">Gambar (.png)</div>
                <div style="font-size: 0.72rem; color: #64748B;">Dokumen Gambar Resolusi Tinggi</div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Kop Surat & Metadata Dokumen Resmi (Tampil saat Cetak / PDF) -->
    <div class="print-header">
      <div style="text-align: center; border-bottom: 2px solid #00004C; padding-bottom: 12px; margin-bottom: 16px;">
        <h1 style="font-size: 16px; margin: 0; font-weight: 800; color: #00004C; letter-spacing: 0.5px;">PT ISS INDONESIA</h1>
        <h2 style="font-size: 12px; margin: 4px 0; font-weight: bold; color: #003399;">REKAPITULASI EVALUASI PENILAIAN KINERJA KARYAWAN CLEANING SERVICE</h2>
        <p style="font-size: 10px; margin: 0; color: #475569;">Unit Penempatan: Pusat Pemerintahan Kota Tangerang Selatan (PEMDA Tangsel)</p>
      </div>

      <table style="width: 100%; margin-bottom: 14px; font-size: 11px; border: none; border-collapse: collapse;">
        <tr style="border: none;">
          <td style="border: none; width: 18%; padding: 2px 0;"><strong>Periode Evaluasi:</strong></td>
          <td style="border: none; padding: 2px 0;">${activePeriode.nama} (${activePeriode.kode})</td>
          <td style="border: none; width: 18%; text-align: right; padding: 2px 0;"><strong>Tanggal Cetak:</strong></td>
          <td style="border: none; width: 22%; text-align: right; padding: 2px 0;"><strong>${tglCetakSekarang}</strong></td>
        </tr>
        <tr style="border: none;">
          <td style="border: none; padding: 2px 0;"><strong>Jumlah Karyawan:</strong></td>
          <td style="border: none; padding: 2px 0;">${db.karyawan.length} Personil Cleaning Service</td>
          <td style="border: none; text-align: right; padding: 2px 0;"><strong>Pusat Dokumen:</strong></td>
          <td style="border: none; text-align: right; padding: 2px 0;">Operasional ISS Tangsel</td>
        </tr>
      </table>
    </div>

    <div class="panel">
      <div class="panel-header" style="display: flex; justify-content: space-between; align-items: center;">
        <div class="panel-title">Tabel Rekapitulasi Nilai Akhir Karyawan</div>
        <div style="display: flex; gap: 8px; align-items: center;">
          <span class="panel-badge" style="background: rgba(30,58,138,0.1); color: var(--iss-navy); font-weight: 600;">Periode: ${activePeriode.nama}</span>
          <span class="panel-badge" style="background: #f1f5f9; color: var(--text-secondary); font-weight: 600;">Tgl Cetak: ${tglCetakSekarang}</span>
        </div>
      </div>
      <div class="table-responsive">
        <table class="data-table" id="table-laporan-cs">
          <thead>
            <tr>
              <th style="width: 30px;">No</th>
              <th style="width: 90px;">NIK ISS</th>
              <th>Nama Karyawan</th>
              <th style="width: 110px;">Jabatan</th>
              <th style="width: 75px;">Disiplin (20%)</th>
              <th style="width: 75px;">Kualitas (35%)</th>
              <th style="width: 75px;">Tgg Jwb (25%)</th>
              <th style="width: 75px;">Kerjasama (20%)</th>
              <th style="width: 85px;">Nilai Akhir</th>
              <th style="width: 60px;">Grade</th>
              <th style="width: 100px;">Predikat</th>
              <th style="width: 70px;">Status</th>
            </tr>
          </thead>
          <tbody>
            ${getSortedKaryawan(db).map((k, idx) => {
              const p = db.penilaian.find(item => item.karyawanId === k.id && item.periodeId === currentLaporanPeriodeId);
              if (p) {
                return `
                  <tr>
                    <td style="text-align: center;">${idx + 1}</td>
                    <td><code>${k.nik}</code></td>
                    <td><strong>${k.nama}</strong></td>
                    <td>${k.jabatan || 'Cleaner'}</td>
                    <td style="text-align: center;">${p.skorDisiplin}</td>
                    <td style="text-align: center;">${p.skorKualitas}</td>
                    <td style="text-align: center;">${p.skorTanggungJawab}</td>
                    <td style="text-align: center;">${p.skorKerjasama}</td>
                    <td style="text-align: center;"><strong style="color:var(--iss-navy);font-size:1rem">${p.nilaiAkhir.toFixed(2)}</strong></td>
                    <td style="text-align: center;"><span class="grade-badge grade-${p.grade}">${p.grade}</span></td>
                    <td>${p.kategori}</td>
                    <td style="text-align: center;"><span class="badge ${p.status === 'FINAL' ? 'badge-success' : 'badge-warning'}">${p.status}</span></td>
                  </tr>
                `;
              } else {
                return `
                  <tr>
                    <td style="text-align: center;">${idx + 1}</td>
                    <td><code>${k.nik}</code></td>
                    <td><strong>${k.nama}</strong></td>
                    <td>${k.jabatan || 'Cleaner'}</td>
                    <td style="text-align: center; color:var(--text-dim)">-</td>
                    <td style="text-align: center; color:var(--text-dim)">-</td>
                    <td style="text-align: center; color:var(--text-dim)">-</td>
                    <td style="text-align: center; color:var(--text-dim)">-</td>
                    <td style="text-align: center; color:var(--text-dim)">-</td>
                    <td style="text-align: center; color:var(--text-dim)">-</td>
                    <td><span class="badge" style="background:#f1f5f9;color:#64748b">Belum Dinilai</span></td>
                    <td style="text-align: center;"><span class="badge badge-draft">DRAFT</span></td>
                  </tr>
                `;
              }
            }).join('')}
          </tbody>
        </table>
      </div>

      <!-- Bagian Penanda Tangan Dokumen Resmi: Operation Manager ISS & Supervisor (Sayuti) -->
      <div class="print-signatures" style="margin-top: 40px; display: flex; justify-content: space-between; page-break-inside: avoid; padding: 0 40px;">
        <div style="text-align: center; width: 240px;">
          <p style="font-size: 0.84rem; color: #0F172A; margin-bottom: 0;">Mengetahui,<br><strong>Operation Manager ISS</strong></p>
          <div style="height: 65px;"></div>
          <p style="font-size: 0.84rem; margin: 0;"><u>( ......................................... )</u><br><span style="font-size: 0.76rem; color: #475569;">NIP. ___________________</span></p>
        </div>

        <div style="text-align: center; width: 260px;">
          <p style="font-size: 0.84rem; color: #0F172A; margin-bottom: 0;">Tangerang Selatan, ${tglCetakSekarang}<br><strong>Service Supervisor (SPV)</strong></p>
          <div style="height: 65px;"></div>
          <p style="font-size: 0.84rem; margin: 0;"><u><strong>SAYUTI</strong></u><br><span style="font-size: 0.76rem; color: #475569;">NIK ISS. 51200</span></p>
        </div>
      </div>
    </div>
  `;
}


// ==========================================================================
// 9. HASIL PENILAIAN SAYA (KARYAWAN)
// ==========================================================================
function renderKaryawanScorecardView(db) {
  const currentKaryawan = getCurrentKaryawan(db);
  const currentPeriodeId = Number(db.selectedPeriodeId || 1);
  const p = db.penilaian.find(item => item.karyawanId === currentKaryawan.id && item.periodeId === currentPeriodeId) 
         || db.penilaian.find(item => item.karyawanId === currentKaryawan.id) 
         || {
    nilaiAkhir: 0,
    grade: '-',
    kategori: 'Belum Dinilai',
    skorDisiplin: 0,
    skorKualitas: 0,
    skorTanggungJawab: 0,
    skorKerjasama: 0,
    catatanSpv: 'Penilaian kinerja Anda untuk periode ini sedang disiapkan oleh Supervisor (SAYUTI).',
    status: 'PENDING',
    feedbackKaryawan: null
  };

  return `
    <div class="page-header">
      <div class="page-title-group">
        <h2>Hasil Penilaian Kinerja Saya</h2>
        <p>Evaluasi kinerja berkala petugas Cleaning Service PT ISS Indonesia</p>
      </div>
      <div>
        <span class="badge ${p.status === 'FINAL' ? 'badge-success' : 'badge-warning'}" style="padding:6px 14px">
          ${p.status === 'FINAL' ? 'RESMI TERVERIFIKASI (FINAL)' : 'STATUS: ' + p.status}
        </span>
      </div>
    </div>

    <div class="scorecard-panel">
      <div class="scorecard-header">
        <div class="employee-card-meta">
          <div class="employee-photo" style="width:64px; height:64px; font-size:1.6rem; display:flex; align-items:center; justify-content:center; background:linear-gradient(135deg, #1e3a8a, #3b82f6); color:white; border-radius:50%; font-weight:800; flex-shrink:0;">
            ${currentKaryawan.nama ? currentKaryawan.nama.charAt(0) : 'K'}
          </div>
          <div class="employee-info">
            <h3>${currentKaryawan.nama}</h3>
            <p>NIK: <strong>${currentKaryawan.nik}</strong> &bull; Jabatan: <strong>${currentKaryawan.jabatan || 'Cleaner'}</strong> &bull; Status: <strong>${currentKaryawan.status || 'Tetap'}</strong></p>
            <p>Unit Kerja: <strong>PT ISS Indonesia &bull; PEMDA Tangerang Selatan</strong> &bull; Supervisor: <strong>SAYUTI</strong></p>
          </div>
        </div>

        <div class="score-badge-jumbo">
          <div style="font-size:0.75rem; color:var(--text-muted); text-transform:uppercase">Nilai Akhir</div>
          <div class="num">${p.nilaiAkhir.toFixed(2)}</div>
          <span class="grade-badge grade-${p.grade}" style="font-size:0.88rem; padding:4px 14px">${p.grade} - ${p.kategori.toUpperCase()}</span>
        </div>
      </div>

      <h4 style="font-size:0.92rem; font-weight:700; color:var(--iss-navy); margin-bottom:14px">Capaian Nilai 4 Aspek Penilaian:</h4>

      <div class="progress-group">
        <div class="progress-meta">
          <span>1. Disiplin Kerja (20%): Kehadiran, Ketepatan Apel &amp; APD</span>
          <strong>${p.skorDisiplin} / 100</strong>
        </div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width: ${p.skorDisiplin}%"></div>
        </div>
      </div>

      <div class="progress-group">
        <div class="progress-meta">
          <span>2. Kualitas Kerja (35%): Kebersihan Ruang Kerja &amp; Toilet</span>
          <strong>${p.skorKualitas} / 100</strong>
        </div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width: ${p.skorKualitas}%"></div>
        </div>
      </div>

      <div class="progress-group">
        <div class="progress-meta">
          <span>3. Tanggung Jawab (25%): Inisiatif Kerja &amp; SOP Chemical</span>
          <strong>${p.skorTanggungJawab} / 100</strong>
        </div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width: ${p.skorTanggungJawab}%"></div>
        </div>
      </div>

      <div class="progress-group">
        <div class="progress-meta">
          <span>4. Kerjasama Tim (20%): Koordinasi &amp; Komunikasi</span>
          <strong>${p.skorKerjasama} / 100</strong>
        </div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" style="width: ${p.skorKerjasama}%"></div>
        </div>
      </div>

      <div class="feedback-box">
        <h4 style="font-size:0.85rem; font-weight:700; color:var(--iss-navy); margin-bottom:6px">Catatan Pembinaan Supervisor:</h4>
        <p style="font-size:0.86rem; color:var(--text-main); font-style:italic">"${p.catatanSpv}"</p>
      </div>

      <div style="margin-top:20px; text-align:right">
        <button class="btn btn-primary" onclick="switchTab('karyawan-feedback')">Tulis Tanggapan Karyawan &rarr;</button>
      </div>
    </div>
  `;
}

// ==========================================================================
// 10. BERI TANGGAPAN (KARYAWAN)
// ==========================================================================
function renderKaryawanFeedbackView(db) {
  const currentKaryawan = getCurrentKaryawan(db);
  const currentPeriodeId = Number(db.selectedPeriodeId || 1);
  const p = db.penilaian.find(item => item.karyawanId === currentKaryawan.id && item.periodeId === currentPeriodeId) 
         || db.penilaian.find(item => item.karyawanId === currentKaryawan.id) 
         || {
    nilaiAkhir: 0, grade: '-', kategori: 'Belum Dinilai', feedbackKaryawan: null
  };
  const currentPeriode = db.periode.find(per => per.id === currentPeriodeId) || { nama: 'Oktober 2026' };
  const hasFeedback = p && p.feedbackKaryawan;

  return `
    <div class="page-header">
      <div class="page-title-group">
        <h2>Beri Tanggapan (Feedback) Karyawan</h2>
        <p>Respon dan komitmen kerja atas hasil penilaian yang diberikan atasan</p>
      </div>
    </div>

    <div class="panel" style="max-width:760px; margin:0 auto">
      <div class="panel-header">
        <div class="panel-title">Formulir Tanggapan Kinerja</div>
        ${hasFeedback 
          ? '<span class="badge badge-success">Tanggapan Sudah Terkirim</span>' 
          : '<span class="badge badge-warning">Menunggu Tanggapan</span>'}
      </div>

      <div style="background:var(--bg-subtle); padding:14px; border-radius:var(--radius-md); margin-bottom:18px;">
        <p style="font-size:0.82rem; color:var(--text-secondary)">
          Nilai Anda: <strong style="color:var(--iss-navy)">${p.nilaiAkhir.toFixed(2)} (${p.grade} - ${p.kategori})</strong> &bull; Periode: ${currentPeriode.nama}
        </p>
      </div>

      ${hasFeedback ? `
        <div class="feedback-box">
          <span class="badge badge-success" style="margin-bottom:8px">Tanggapan Tersimpan di Sistem</span>
          <p style="font-size:0.88rem; color:var(--text-main); line-height:1.6; margin-bottom:6px">"${p.feedbackKaryawan}"</p>
          <div style="font-size:0.74rem; color:var(--text-muted)">Waktu kirim: ${p.tglFeedback}</div>
        </div>
        <div style="margin-top:16px">
          <button class="btn btn-outline btn-sm" onclick="editFeedbackAgain()">Ubah Tanggapan</button>
        </div>
      ` : `
        <form onsubmit="kirimFeedbackKaryawan(event)">
          <div class="form-group">
            <label class="form-label">Tuliskan respon, tanggapan, atau komitmen perbaikan Anda:</label>
            <textarea id="input-feedback-teks" class="form-input" rows="4" placeholder="Tuliskan tanggapan Anda di sini (minimal 10 karakter)..." required></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-block">Kirim Tanggapan ke Atasan</button>
        </form>
      `}
    </div>
  `;
}

function kirimFeedbackKaryawan(e) {
  e.preventDefault();
  const teks = document.getElementById('input-feedback-teks').value.trim();

  if (teks.length < 10) {
    alert('Tanggapan wajib diisi minimal 10 karakter!');
    return;
  }

  const db = getDb();
  const currentKaryawan = getCurrentKaryawan(db);
  const currentPeriodeId = Number(db.selectedPeriodeId || 1);
  const p = db.penilaian.find(item => item.karyawanId === currentKaryawan.id && item.periodeId === currentPeriodeId) 
         || db.penilaian.find(item => item.karyawanId === currentKaryawan.id);
  if (p) {
    p.feedbackKaryawan = teks;
    const now = new Date();
    p.tglFeedback = now.toISOString().replace('T', ' ').substring(0, 19);
    saveDb(db);
    showToast('Tanggapan Anda berhasil disimpan!', 'success');
    renderContent();
  } else {
    showToast('Data penilaian untuk periode ini belum tersedia.', 'warning');
  }
}

function editFeedbackAgain() {
  const db = getDb();
  const currentKaryawan = getCurrentKaryawan(db);
  const currentPeriodeId = Number(db.selectedPeriodeId || 1);
  const p = db.penilaian.find(item => item.karyawanId === currentKaryawan.id && item.periodeId === currentPeriodeId) 
         || db.penilaian.find(item => item.karyawanId === currentKaryawan.id);
  if (p) {
    p.feedbackKaryawan = null;
    saveDb(db);
    renderContent();
  }
}

// ==========================================================================
// 11. PROFIL KARYAWAN (KARYAWAN)
// ==========================================================================
function renderKaryawanProfilView(db) {
  const k = getCurrentKaryawan(db);
  return `
    <div class="page-header">
      <div class="page-title-group">
        <h2>Profil Karyawan</h2>
        <p>Informasi data diri dan status kepegawaian petugas PT ISS Indonesia</p>
      </div>
    </div>

    <div class="panel" style="max-width:540px; margin:0 auto">
      <div style="display:flex; gap:16px; align-items:center; margin-bottom:20px; padding-bottom:16px; border-bottom:1px solid var(--border-color)">
        <div class="employee-photo" style="width:72px; height:72px; font-size:1.8rem; display:flex; align-items:center; justify-content:center; background:linear-gradient(135deg, #00004c 0%, #003399 55%, #0284c7 100%); color:white; border-radius:50%; font-weight:800; flex-shrink:0; box-shadow: 0 4px 12px rgba(0, 51, 153, 0.25);">
          ${k.nama ? k.nama.charAt(0) : 'K'}
        </div>
        <div>
          <h3 style="font-size:1.25rem; font-weight:800; color:var(--iss-navy); margin:0 0 4px 0;">${k.nama}</h3>
          <p style="color:var(--text-secondary); font-weight:600; margin:0 0 6px 0;">${k.jabatan || 'Cleaner'}</p>
          <span class="badge ${k.status === 'Tetap' ? 'badge-success' : 'badge-warning'}">
            Karyawan ${k.status || 'Tetap'}
          </span>
        </div>
      </div>

      <div class="breakdown-list">
        <div class="breakdown-item" style="padding: 12px 0; border-bottom: 1px solid #edf4fc;">
          <span class="label" style="font-weight: 600; color: var(--text-secondary);">Nama Lengkap:</span>
          <span class="val" style="font-weight: 700; color: var(--text-main); font-size: 0.95rem;">${k.nama}</span>
        </div>
        <div class="breakdown-item" style="padding: 12px 0; border-bottom: 1px solid #edf4fc;">
          <span class="label" style="font-weight: 600; color: var(--text-secondary);">Nomor Induk Karyawan (NIK):</span>
          <span class="val"><code style="font-weight: 700; font-size: 0.95rem; color: var(--iss-navy); background: #edf4fc; padding: 2px 8px; border-radius: 4px;">${k.nik}</code></span>
        </div>
        <div class="breakdown-item" style="padding: 12px 0; border-bottom: 1px solid #edf4fc;">
          <span class="label" style="font-weight: 600; color: var(--text-secondary);">Jabatan:</span>
          <span class="val" style="font-weight: 600; color: var(--text-main);">${k.jabatan || 'Cleaner'}</span>
        </div>
        <div class="breakdown-item" style="padding: 12px 0;">
          <span class="label" style="font-weight: 600; color: var(--text-secondary);">Status Karyawan:</span>
          <span class="val">
            <span class="badge ${k.status === 'Tetap' ? 'badge-success' : 'badge-warning'}" style="font-weight: 700;">
              ${k.status || 'Tetap'}
            </span>
          </span>
        </div>
      </div>
    </div>
  `;
}

// --- AKSI MODAL TAMBAH KARYAWAN / PENGGUNA ---
function openAddKaryawanModal() {
  const nama = prompt('Masukkan Nama Lengkap Karyawan:');
  if (!nama) return;
  const nik = prompt('Masukkan NIK ISS (Contoh: 31659999):', '31659999');
  if (!nik) return;
  const status = confirm('Apakah Karyawan Tetap? (Klik OK untuk Tetap, Batal untuk Kontrak)') ? 'Tetap' : 'Kontrak';

  const db = getDb();
  const kId = db.karyawan.length > 0 ? Math.max(...db.karyawan.map(x => Number(x.id) || 0)) + 1 : 1;
  const uId = db.users.length > 0 ? Math.max(...db.users.map(x => Number(x.id) || 0)) + 1 : 1;
  db.karyawan.push({
    id: kId,
    nik: nik,
    nama: nama,
    jabatan: 'Cleaner',
    status: status,
    password: nik
  });
  db.users.push({
    id: uId,
    username: nik,
    nik: nik,
    role: 'karyawan',
    roleLabel: 'Cleaner',
    nama: nama,
    status: status,
    karyawanId: kId,
    password: nik
  });
  saveDb(db);
  showToast(`Karyawan ${nama} (${nik}) berhasil didaftarkan!`, 'success');
  renderContent();
}

function hapusKaryawan(id) {
  if (!confirm('Apakah Anda yakin ingin menghapus data karyawan ini?')) return;
  const db = getDb();
  db.karyawan = db.karyawan.filter(k => k.id !== id);
  saveDb(db);
  showToast('Data karyawan berhasil dihapus.', 'info');
  renderContent();
}

function openAddUserModal() {
  const username = prompt('Masukkan Username Baru:');
  if (!username) return;
  const nama = prompt('Masukkan Nama Lengkap:');
  const role = prompt('Pilih Peran: admin / supervisor / karyawan', 'karyawan');

  const db = getDb();
  db.users.push({
    id: db.users.length + 1,
    username: username.toLowerCase(),
    nama: nama || username,
    role: role.toLowerCase(),
    status: 'Aktif',
    unit: 'PEMDA Tangsel'
  });
  saveDb(db);
  showToast(`Pengguna ${username} berhasil dibuat!`, 'success');
  renderContent();
}

// ==========================================================================
// 12. MODAL & FITUR EDIT REKAPITULASI NILAI
// ==========================================================================
function openEditPenilaianModal(penilaianId) {
  const db = getDb();
  const p = db.penilaian.find(item => item.id === penilaianId);
  if (!p) {
    showToast('Data penilaian tidak ditemukan!', 'danger');
    return;
  }
  const k = db.karyawan.find(item => item.id === p.karyawanId) || { nama: 'Karyawan', nik: '-', gedung: '-' };

  // Set nilai ke elemen modal
  const idEl = document.getElementById('edit-penilaian-id');
  const subEl = document.getElementById('edit-modal-subtitle');
  const dEl = document.getElementById('edit-input-disiplin');
  const kEl = document.getElementById('edit-input-kualitas');
  const tEl = document.getElementById('edit-input-tanggung');
  const cEl = document.getElementById('edit-input-kerjasama');
  const stEl = document.getElementById('edit-select-status');
  const notEl = document.getElementById('edit-input-catatan');

  if (idEl) idEl.value = p.id;
  if (subEl) {
    subEl.innerHTML = `Karyawan: <strong>${k.nama}</strong> (NIK: <code>${k.nik}</code>) `;
  }
  if (dEl) dEl.value = p.skorDisiplin;
  if (kEl) kEl.value = p.skorKualitas;
  if (tEl) tEl.value = p.skorTanggungJawab;
  if (cEl) cEl.value = p.skorKerjasama;
  if (stEl) stEl.value = p.status || 'FINAL';
  if (notEl) notEl.value = p.catatanSpv || '';

  calcModalEditScoreLive();

  const modal = document.getElementById('modal-edit-penilaian');
  if (modal) modal.classList.add('active');
}

function closeEditPenilaianModal() {
  const modal = document.getElementById('modal-edit-penilaian');
  if (modal) modal.classList.remove('active');
}

function calcModalEditScoreLive() {
  const db = getDb();
  const dEl = document.getElementById('edit-input-disiplin');
  const kEl = document.getElementById('edit-input-kualitas');
  const tEl = document.getElementById('edit-input-tanggung');
  const cEl = document.getElementById('edit-input-kerjasama');

  if (!dEl || !kEl || !tEl || !cEl) return;

  const d = Math.min(100, Math.max(0, Number(dEl.value) || 0));
  const k = Math.min(100, Math.max(0, Number(kEl.value) || 0));
  const t = Math.min(100, Math.max(0, Number(tEl.value) || 0));
  const c = Math.min(100, Math.max(0, Number(cEl.value) || 0));

  const res = hitungNilaiDanGrade(d, k, t, c, db.bobotAspek);

  const scoreEl = document.getElementById('edit-live-score');
  const gradeEl = document.getElementById('edit-live-grade');
  const katEl = document.getElementById('edit-live-kategori');

  if (scoreEl) scoreEl.innerText = res.nilaiAkhir.toFixed(2);
  if (gradeEl) {
    gradeEl.className = `modal-grade-pill grade-badge grade-${res.grade}`;
    gradeEl.innerText = `Grade ${res.grade}`;
  }
  if (katEl) katEl.innerText = res.kategori;
}

function handleSaveEditPenilaian() {
  const db = getDb();
  const idEl = document.getElementById('edit-penilaian-id');
  if (!idEl) return;

  const pId = Number(idEl.value);
  const p = db.penilaian.find(item => item.id === pId);
  if (!p) {
    showToast('Data penilaian tidak ditemukan!', 'danger');
    return;
  }

  const d = Number(document.getElementById('edit-input-disiplin').value);
  const k = Number(document.getElementById('edit-input-kualitas').value);
  const t = Number(document.getElementById('edit-input-tanggung').value);
  const c = Number(document.getElementById('edit-input-kerjasama').value);
  const status = document.getElementById('edit-select-status').value;
  const catatan = document.getElementById('edit-input-catatan').value.trim();

  // Validasi nilai 0-100
  if (isNaN(d) || d < 0 || d > 100 || isNaN(k) || k < 0 || k > 100 ||
      isNaN(t) || t < 0 || t > 100 || isNaN(c) || c < 0 || c > 100) {
    showToast('Semua nilai aspek harus di antara 0 sampai 100!', 'danger');
    return;
  }

  const res = hitungNilaiDanGrade(d, k, t, c, db.bobotAspek);

  p.skorDisiplin = d;
  p.skorKualitas = k;
  p.skorTanggungJawab = t;
  p.skorKerjasama = c;
  p.nilaiAkhir = res.nilaiAkhir;
  p.grade = res.grade;
  p.kategori = res.kategori;
  p.status = status;
  p.catatanSpv = catatan;

  if (status === 'FINAL' && !p.tglFinalisasi) {
    p.tglFinalisasi = new Date().toISOString().replace('T', ' ').substring(0, 19);
  }

  const kary = db.karyawan.find(item => item.id === p.karyawanId);

  saveDb(db);
  closeEditPenilaianModal();
  showToast(`Nilai kinerja ${kary ? kary.nama : ''} berhasil diperbarui!`, 'success');
  renderContent();
}


// --- FILTER SEARCH & PERIODE DI DASHBOARD ---
function handleSearchDashboardKaryawan(query) {
  const q = (query || '').toLowerCase().trim();
  const rows = document.querySelectorAll('#dashboard-rekap-tbody tr');
  let visibleCount = 0;

  rows.forEach(row => {
    const nama = row.getAttribute('data-nama') || '';
    const nik = row.getAttribute('data-nik') || '';
    const gedung = row.getAttribute('data-gedung') || '';
    const textContent = row.textContent.toLowerCase();

    if (!q || nama.includes(q) || nik.includes(q) || gedung.includes(q) || textContent.includes(q)) {
      row.style.display = '';
      visibleCount++;
    } else {
      row.style.display = 'none';
    }
  });

  const countBadge = document.getElementById('rekap-count-badge');
  if (countBadge) {
    countBadge.innerText = `Menampilkan ${visibleCount} dari ${rows.length} Karyawan`;
  }
}

function handleSelectPeriodeDashboard(periodeId) {
  const db = getDb();
  db.selectedPeriodeId = Number(periodeId);
  saveDb(db);
  renderContent();
  const per = db.periode.find(p => p.id === Number(periodeId));
  showToast(`Menampilkan data evaluasi ${per ? per.nama : ''}`, 'info');
}


// --- MANAJEMEN PENGGUNA OLEH ADMIN (MODAL, EDIT, GANTI SANDI, STATUS KARYAWAN) ---
function handleSearchUsers(query) {
  const q = (query || '').toLowerCase().trim();
  const rows = document.querySelectorAll('#user-table-tbody tr');
  let visible = 0;
  rows.forEach(r => {
    const nama = r.getAttribute('data-nama') || '';
    const user = r.getAttribute('data-user') || '';
    const role = r.getAttribute('data-role') || '';
    const text = r.textContent.toLowerCase();
    if (!q || nama.includes(q) || user.includes(q) || role.includes(q) || text.includes(q)) {
      r.style.display = '';
      visible++;
    } else {
      r.style.display = 'none';
    }
  });
  const badge = document.getElementById('user-count-badge');
  if (badge) badge.innerText = `Menampilkan ${visible} dari ${rows.length} Akun`;
}

function openAddUserModal() {
  const modal = document.getElementById('modal-add-user');
  if (modal) {
    document.getElementById('add-user-nama').value = '';
    document.getElementById('add-user-nik').value = '';
    document.getElementById('add-user-role').value = 'karyawan';
    document.getElementById('add-user-status').value = 'Tetap';
    document.getElementById('add-user-password').value = '';
    modal.classList.add('active');
  }
}

function closeAddUserModal() {
  const modal = document.getElementById('modal-add-user');
  if (modal) modal.classList.remove('active');
}

function saveAddUser() {
  const nama = document.getElementById('add-user-nama').value.trim();
  const username = document.getElementById('add-user-nik').value.trim();
  const role = document.getElementById('add-user-role').value;
  const status = document.getElementById('add-user-status').value;
  const pass = document.getElementById('add-user-password').value.trim() || username || '123';

  if (!nama || !username) {
    showToast('Nama Lengkap dan Username/NIK wajib diisi!', 'danger');
    return;
  }

  const db = getDb();
  if (db.users.some(u => (u.username && u.username.toLowerCase() === username.toLowerCase()) || (u.nik && u.nik.toLowerCase() === username.toLowerCase()))) {
    showToast('Username / NIK sudah terdaftar!', 'danger');
    return;
  }

  const newId = db.users.length > 0 ? Math.max(...db.users.map(u => Number(u.id) || 0)) + 1 : 1;
  const newUser = {
    id: newId,
    username: username,
    nik: username,
    nama: nama,
    role: role,
    roleLabel: role === 'admin' ? 'Admin' : (role === 'supervisor' ? 'Supervisor' : 'Cleaner'),
    status: status,
    password: pass
  };

  db.users.push(newUser);

  // Jika karyawan, masukkan juga ke db.karyawan
  if (role === 'karyawan') {
    const kId = db.karyawan.length > 0 ? Math.max(...db.karyawan.map(k => Number(k.id) || 0)) + 1 : 1;
    newUser.karyawanId = kId;
    db.karyawan.push({
      id: kId,
      nik: username,
      username: username,
      nama: nama,
      jabatan: 'Cleaner',
      status: status,
      password: pass
    });
  }

  saveDb(db);
  closeAddUserModal();
  showToast(`Pengguna ${nama} (${username}) berhasil didaftarkan!`, 'success');
  renderContent();
}

function toggleTablePasswordMask(userId) {
  const el = document.getElementById('pw-mask-' + userId);
  if (!el) return;
  const shown = el.getAttribute('data-shown') === '1';
  const btn = el.nextElementSibling;
  if (shown) {
    el.innerText = '••••••••';
    el.setAttribute('data-shown', '0');
    if (btn) btn.innerText = 'Lihat';
  } else {
    el.innerText = el.getAttribute('data-pw') || '-';
    el.setAttribute('data-shown', '1');
    if (btn) btn.innerText = 'Tutup';
  }
}

function openEditUserModal(userId) {
  const db = getDb();
  const u = db.users.find(x => x.id === userId);
  if (!u) return;

  const modal = document.getElementById('modal-edit-user');
  if (modal) {
    document.getElementById('edit-user-id').value = u.id;
    document.getElementById('edit-user-nama').value = u.nama;
    document.getElementById('edit-user-nik').value = u.username;
    document.getElementById('edit-user-role').value = u.role;
    document.getElementById('edit-user-status').value = u.status || 'Tetap';
    document.getElementById('edit-user-password').value = '';
    const hintEl = document.getElementById('edit-user-current-pass-hint');
    if (hintEl) {
      hintEl.innerHTML = `Kata sandi aktif saat ini: <code>${escapeHtml(u.password || u.nik || '-')}</code> (isi kolom di atas jika ingin menggantinya).`;
    }
    modal.classList.add('active');
  }
}

function closeEditUserModal() {
  const modal = document.getElementById('modal-edit-user');
  if (modal) modal.classList.remove('active');
}

function saveEditUser() {
  const db = getDb();
  const id = Number(document.getElementById('edit-user-id').value);
  const u = db.users.find(x => x.id === id);
  if (!u) return;

  const nama = document.getElementById('edit-user-nama').value.trim();
  const username = document.getElementById('edit-user-nik').value.trim();
  const role = document.getElementById('edit-user-role').value;
  const status = document.getElementById('edit-user-status').value;
  const newPass = document.getElementById('edit-user-password').value.trim();

  if (!nama || !username) {
    showToast('Nama Lengkap dan NIK/Username tidak boleh kosong!', 'danger');
    return;
  }

  // Cegah duplikasi username dengan pengguna lain
  const duplicateUser = db.users.find(x =>
    x.id !== id &&
    ((x.username && x.username.toLowerCase() === username.toLowerCase()) ||
     (x.nik && x.nik.toLowerCase() === username.toLowerCase()))
  );
  if (duplicateUser) {
    showToast(`Username / NIK "${username}" sudah digunakan oleh ${duplicateUser.nama}!`, 'danger');
    return;
  }

  // Simpan identitas lama sebelum diubah untuk mencocokkan record di db.karyawan
  const prevNik = u.nik;
  const prevUsername = u.username;
  const prevNama = u.nama;

  u.nama = nama;
  u.username = username;
  u.nik = username;
  u.role = role;
  u.roleLabel = role === 'admin' ? 'Admin' : (role === 'supervisor' ? 'Supervisor' : 'Cleaner');
  u.status = status;
  if (newPass) {
    u.password = newPass;
  }

  // Sinkronkan secara menyeluruh ke db.karyawan
  const linkedK = findLinkedKaryawan(db, u, { prevNik, prevUsername, prevNama });
  if (linkedK) {
    linkedK.nama = nama;
    linkedK.nik = username;
    linkedK.username = username;
    linkedK.status = status;
    linkedK.jabatan = role === 'admin' ? 'Admin' : (role === 'supervisor' ? 'Supervisor' : 'Cleaner');
    if (newPass) {
      linkedK.password = newPass;
    } else if (u.password) {
      linkedK.password = u.password;
    }
    u.karyawanId = linkedK.id;
  } else if (role === 'karyawan') {
    const newKId = db.karyawan.length > 0 ? Math.max(...db.karyawan.map(x => Number(x.id) || 0)) + 1 : 1;
    db.karyawan.push({
      id: newKId,
      nik: username,
      username: username,
      nama: nama,
      jabatan: 'Cleaner',
      status: status,
      password: u.password || username
    });
    u.karyawanId = newKId;
  }

  // Jika mengedit akun yang sedang login
  if (db.currentUser && db.currentUser.id === u.id) {
    db.currentUser = u;
    db.activeRole = u.role;
  }

  saveDb(db);
  closeEditUserModal();
  showToast(`Data dan kata sandi pengguna ${nama} berhasil disimpan!`, 'success');
  renderContent();
}

function promptChangeUserPassword(userId) {
  const db = getDb();
  const u = db.users.find(x => x.id === userId);
  if (!u) return;

  const newPass = prompt(`Masukkan Kata Sandi Baru untuk ${u.nama} (Username/NIK: ${u.username}):`, u.password || u.nik);
  if (!newPass || !newPass.trim()) return;

  const cleanPass = newPass.trim();
  u.password = cleanPass;
  const linkedK = findLinkedKaryawan(db, u);
  if (linkedK) {
    linkedK.password = cleanPass;
    u.karyawanId = linkedK.id;
  }
  if (db.currentUser && db.currentUser.id === u.id) {
    db.currentUser.password = cleanPass;
  }

  saveDb(db);
  showToast(`Kata sandi untuk ${u.nama} berhasil diubah dan disinkronkan!`, 'success');
  renderContent();
}

function deleteUser(userId) {
  const db = getDb();
  const u = db.users.find(x => x.id === userId);
  if (!u) return;
  if (u.role === 'admin') {
    showToast('Akun Administrator utama tidak dapat dihapus!', 'danger');
    return;
  }
  if (!confirm(`Apakah Anda yakin ingin menghapus akun ${u.nama} (${u.username})?`)) return;

  db.users = db.users.filter(x => x.id !== userId);
  if (u.karyawanId) {
    db.karyawan = db.karyawan.filter(k => k.id !== u.karyawanId);
  }
  saveDb(db);
  showToast(`Akun ${u.nama} berhasil dihapus.`, 'info');
  renderContent();
}

function openEditKaryawanStatusModal(karyawanId) {
  const db = getDb();
  const k = db.karyawan.find(item => item.id === karyawanId);
  if (!k) return;

  const currentStatus = k.status || 'Tetap';
  const newStatus = currentStatus === 'Tetap' ? 'Kontrak' : 'Tetap';
  if (confirm(`Ubah status karyawan ${k.nama} dari ${currentStatus} menjadi ${newStatus}?`)) {
    k.status = newStatus;
    // Sinkronkan ke db.users
    const u = db.users.find(x => x.nik === k.nik || x.karyawanId === k.id);
    if (u) u.status = newStatus;
    saveDb(db);
    showToast(`Status karyawan ${k.nama} berhasil diubah menjadi ${newStatus}!`, 'success');
    renderContent();
  }
}


// --- MANAJEMEN PERIODE PENILAIAN & FILTER CETAK LAPORAN ---
function openTambahPeriodeModal() {
  const modal = document.getElementById('modal-tambah-periode');
  if (modal) {
    const db = getDb();
    const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

    let nextYear = 2026;
    let nextMonth = 11; // default ke November 2026

    if (db.periode && db.periode.length > 0) {
      const latest = db.periode[0];
      if (latest && latest.tglSelesai) {
        const parts = latest.tglSelesai.split('-');
        let y = parseInt(parts[0], 10);
        let m = parseInt(parts[1], 10);
        m += 1;
        if (m > 12) {
          m = 1;
          y += 1;
        }
        nextYear = y;
        nextMonth = m;
      }
    }

    const mStr = String(nextMonth).padStart(2, '0');
    const yStr = String(nextYear);
    const lastDay = new Date(nextYear, nextMonth, 0).getDate();

    document.getElementById('input-periode-nama').value = `Periode ${monthNames[nextMonth - 1]} ${yStr}`;
    document.getElementById('input-periode-kode').value = `PER-${yStr}-${mStr}`;
    document.getElementById('input-periode-mulai').value = `${yStr}-${mStr}-01`;
    document.getElementById('input-periode-selesai').value = `${yStr}-${mStr}-${String(lastDay).padStart(2, '0')}`;
    document.getElementById('input-periode-status').value = 'Aktif';

    modal.classList.add('active');
  }
}

function closeTambahPeriodeModal() {
  const modal = document.getElementById('modal-tambah-periode');
  if (modal) modal.classList.remove('active');
}

function simpanTambahPeriode() {
  const nama = document.getElementById('input-periode-nama').value.trim();
  const kode = document.getElementById('input-periode-kode').value.trim();
  const tglMulai = document.getElementById('input-periode-mulai').value;
  const tglSelesai = document.getElementById('input-periode-selesai').value;
  const status = document.getElementById('input-periode-status').value;

  if (!nama || !kode || !tglMulai || !tglSelesai) {
    showToast('Seluruh kolom periode wajib diisi!', 'danger');
    return;
  }

  const db = getDb();
  if (db.periode.some(p => p.kode.toLowerCase() === kode.toLowerCase())) {
    showToast('Kode periode sudah ada! Gunakan kode lain.', 'danger');
    return;
  }

  const newId = db.periode.length > 0 ? Math.max(...db.periode.map(p => p.id)) + 1 : 1;

  // Jika status baru adalah 'Aktif', set periode lain jadi 'Selesai' dan jadikan ini aktif
  if (status === 'Aktif') {
    db.periode.forEach(p => { p.status = 'Selesai'; });
    db.selectedPeriodeId = newId;
    db.laporanPeriodeId = newId;
  }

  db.periode.unshift({
    id: newId,
    kode: kode,
    nama: nama,
    tglMulai: tglMulai,
    tglSelesai: tglSelesai,
    status: status
  });

  saveDb(db);
  closeTambahPeriodeModal();
  showToast(`Periode "${nama}" berhasil dibuka dan langsung aktif!`, 'success');
  renderContent();
}

function toggleStatusPeriode(periodeId) {
  const db = getDb();
  const p = db.periode.find(x => x.id === periodeId);
  if (!p) return;

  if (p.status === 'Aktif') {
    p.status = 'Selesai';
    showToast(`Periode "${p.nama}" berhasil ditutup.`, 'info');
  } else {
    // Non-aktifkan periode lain jika ingin 1 yang aktif
    db.periode.forEach(item => { item.status = 'Selesai'; });
    p.status = 'Aktif';
    db.selectedPeriodeId = p.id;
    db.laporanPeriodeId = p.id;
    showToast(`Periode "${p.nama}" sekarang aktif berjalan.`, 'success');
  }

  saveDb(db);
  renderContent();
}

function hapusPeriode(periodeId) {
  const db = getDb();
  const p = db.periode.find(x => x.id === periodeId);
  if (!p) return;

  if (db.periode.length <= 1) {
    showToast('Minimal harus ada 1 periode dalam sistem!', 'danger');
    return;
  }

  if (!confirm(`Apakah Anda yakin ingin menghapus data "${p.nama}"?`)) return;

  db.periode = db.periode.filter(x => x.id !== periodeId);
  db.penilaian = db.penilaian.filter(x => x.periodeId !== periodeId);

  if (db.selectedPeriodeId === periodeId) {
    db.selectedPeriodeId = db.periode[0].id;
  }
  if (db.laporanPeriodeId === periodeId) {
    db.laporanPeriodeId = db.periode[0].id;
  }

  saveDb(db);
  showToast(`Periode "${p.nama}" berhasil dihapus.`, 'info');
  renderContent();
}

function handleSelectPeriodeLaporan(periodeId) {
  const db = getDb();
  db.laporanPeriodeId = Number(periodeId);
  saveDb(db);
  renderContent();
  const per = db.periode.find(p => p.id === Number(periodeId));
  showToast(`Menampilkan rekap laporan untuk ${per ? per.nama : ''}`, 'info');
}

// --- INISIALISASI SAAT HALAMAN DIBUKA ---
document.addEventListener('DOMContentLoaded', () => {
  renderApp();
  // Tarik data terbaru dari Cloud Firebase
  syncFromCloud(true);
});

// ==========================================================================

// ==========================================================================
// FUNGSI EKSPOR MULTI-FORMAT LAPORAN (PDF, EXCEL, WORD, GAMBAR PNG)
// DENGAN TANGGAL CETAK DINAMIS & PENANDA TANGAN OPERATION MANAGER & SPV SAYUTI
// ==========================================================================

function cetakLaporanPdf() {
  window.print();
}

function eksporLaporanExcel() {
  const db = getDb();
  const currentLaporanPeriodeId = Number(db.laporanPeriodeId || db.selectedPeriodeId || (db.periode[0] ? db.periode[0].id : 1));
  const activePeriode = db.periode.find(p => p.id === currentLaporanPeriodeId) || db.periode[0] || { nama: 'Periode Berjalan', kode: 'PER-2026-10' };
  const tglCetak = formatTanggalSekarangIndo();
  const safeName = 'Laporan_Evaluasi_Kinerja_ISS_' + activePeriode.nama.replace(/[^a-zA-Z0-9]/g, '_');

  // 1. Prioritas Utama: Buat berkas .xlsx murni (OpenXML) menggunakan SheetJS
  // Format ini 100% kompatibel dan langsung terbuka di aplikasi HP (Google Sheets, WPS, Numbers, Excel Mobile) tanpa kode teks
  if (typeof XLSX !== 'undefined') {
    const wsData = [
      ['PT ISS INDONESIA - PEMDA TANGERANG SELATAN'],
      ['REKAPITULASI EVALUASI PENILAIAN KINERJA KARYAWAN CLEANING SERVICE'],
      ['Periode Evaluasi:', `${activePeriode.nama} (${activePeriode.kode})`, '', '', 'Tanggal Cetak:', tglCetak],
      ['Total Personil:', `${db.karyawan.length} Karyawan CS`, '', '', 'Unit Kerja:', 'PEMDA Tangerang Selatan'],
      [],
      ['NO', 'NIK ISS', 'NAMA LENGKAP KARYAWAN', 'JABATAN', 'DISIPLIN (20%)', 'KUALITAS (35%)', 'TGG JWB (25%)', 'KERJASAMA (20%)', 'NILAI AKHIR', 'GRADE', 'PREDIKAT', 'STATUS']
    ];

    const sortedKaryawan = getSortedKaryawan(db);

    sortedKaryawan.forEach((k, idx) => {
      const p = db.penilaian.find(item => item.karyawanId === k.id && item.periodeId === currentLaporanPeriodeId);
      if (p) {
        wsData.push([
          idx + 1,
          k.nik,
          k.nama,
          k.jabatan || 'Cleaner',
          p.skorDisiplin,
          p.skorKualitas,
          p.skorTanggungJawab,
          p.skorKerjasama,
          Number(p.nilaiAkhir.toFixed(2)),
          p.grade,
          p.kategori,
          p.status
        ]);
      } else {
        wsData.push([
          idx + 1,
          k.nik,
          k.nama,
          k.jabatan || 'Cleaner',
          '-',
          '-',
          '-',
          '-',
          '-',
          '-',
          'Belum Dinilai',
          'DRAFT'
        ]);
      }
    });

    wsData.push([]);
    wsData.push([]);
    wsData.push(['Mengetahui,', '', '', '', '', '', '', 'Tangerang Selatan, ' + tglCetak]);
    wsData.push(['Operation Manager ISS', '', '', '', '', '', '', 'Service Supervisor (SPV)']);
    wsData.push([]);
    wsData.push([]);
    wsData.push(['( ......................................... )', '', '', '', '', '', '', 'SAYUTI']);
    wsData.push(['NIP. ___________________', '', '', '', '', '', '', 'NIK ISS. 51200']);

    const ws = XLSX.utils.aoa_to_sheet(wsData);

    // Atur lebar kolom agar rapi di layar HP
    ws['!cols'] = [
      { wch: 6 },  // NO
      { wch: 14 }, // NIK
      { wch: 30 }, // NAMA
      { wch: 16 }, // JABATAN
      { wch: 14 }, // DISIPLIN
      { wch: 14 }, // KUALITAS
      { wch: 14 }, // TGG JWB
      { wch: 14 }, // KERJASAMA
      { wch: 12 }, // NILAI AKHIR
      { wch: 8 },  // GRADE
      { wch: 16 }, // PREDIKAT
      { wch: 10 }  // STATUS
    ];

    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Rekap Nilai ISS');
    XLSX.writeFile(wb, safeName + '.xlsx');
    showToast('Laporan berhasil diunduh dalam format Excel (.xlsx) resmi!', 'success');
    return;
  }

  // 2. Fallback: Standar CSV Murni ber-BOM UTF-8 (Natively didukung 100% viewer HP tanpa tag HTML)
  let csvContent = '\uFEFF';
  csvContent += `"PT ISS INDONESIA - PEMDA TANGERANG SELATAN"\n`;
  csvContent += `"REKAPITULASI EVALUASI PENILAIAN KINERJA KARYAWAN CLEANING SERVICE"\n`;
  csvContent += `"Periode Evaluasi:","${activePeriode.nama} (${activePeriode.kode})","Tanggal Cetak:","${tglCetak}"\n`;
  csvContent += `"Total Karyawan:","${db.karyawan.length} Personil CS","Unit Kerja:","PEMDA Tangerang Selatan"\n\n`;
  csvContent += `"NO","NIK ISS","NAMA LENGKAP KARYAWAN","JABATAN","DISIPLIN (20%)","KUALITAS (35%)","TGG JWB (25%)","KERJASAMA (20%)","NILAI AKHIR","GRADE","PREDIKAT","STATUS"\n`;

  getSortedKaryawan(db).forEach((k, idx) => {
    const p = db.penilaian.find(item => item.karyawanId === k.id && item.periodeId === currentLaporanPeriodeId);
    if (p) {
      csvContent += `${idx + 1},"${k.nik}","${k.nama}","${k.jabatan || 'Cleaner'}",${p.skorDisiplin},${p.skorKualitas},${p.skorTanggungJawab},${p.skorKerjasama},"${p.nilaiAkhir.toFixed(2)}","${p.grade}","${p.kategori}","${p.status}"\n`;
    } else {
      csvContent += `${idx + 1},"${k.nik}","${k.nama}","${k.jabatan || 'Cleaner'}","-","-","-","-","-","-","Belum Dinilai","DRAFT"\n`;
    }
  });

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = safeName + '.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Laporan berhasil diunduh dalam format Spreadsheet (.csv)!', 'success');
}


function eksporLaporanWord() {
  const db = getDb();
  const currentLaporanPeriodeId = Number(db.laporanPeriodeId || db.selectedPeriodeId || (db.periode[0] ? db.periode[0].id : 1));
  const activePeriode = db.periode.find(p => p.id === currentLaporanPeriodeId) || db.periode[0] || { nama: 'Periode Berjalan', kode: 'PER-2026-10' };
  const tglCetak = formatTanggalSekarangIndo();
  
  let rowsHtml = '';
  getSortedKaryawan(db).forEach((k, idx) => {
    const p = db.penilaian.find(item => item.karyawanId === k.id && item.periodeId === currentLaporanPeriodeId);
    if (p) {
      rowsHtml += `
        <tr>
          <td style="text-align:center; padding:5px;">${idx + 1}</td>
          <td style="padding:5px;">${k.nik}</td>
          <td style="padding:5px; font-weight:bold;">${k.nama}</td>
          <td style="padding:5px;">${k.jabatan || 'Cleaner'}</td>
          <td style="text-align:center; padding:5px;">${p.skorDisiplin}</td>
          <td style="text-align:center; padding:5px;">${p.skorKualitas}</td>
          <td style="text-align:center; padding:5px;">${p.skorTanggungJawab}</td>
          <td style="text-align:center; padding:5px;">${p.skorKerjasama}</td>
          <td style="text-align:center; font-weight:bold; padding:5px;">${p.nilaiAkhir.toFixed(2)}</td>
          <td style="text-align:center; font-weight:bold; padding:5px;">${p.grade}</td>
          <td style="padding:5px;">${p.kategori}</td>
          <td style="text-align:center; padding:5px;">${p.status}</td>
        </tr>
      `;
    } else {
      rowsHtml += `
        <tr>
          <td style="text-align:center; padding:5px;">${idx + 1}</td>
          <td style="padding:5px;">${k.nik}</td>
          <td style="padding:5px; font-weight:bold;">${k.nama}</td>
          <td style="padding:5px;">${k.jabatan || 'Cleaner'}</td>
          <td style="text-align:center; padding:5px;">-</td>
          <td style="text-align:center; padding:5px;">-</td>
          <td style="text-align:center; padding:5px;">-</td>
          <td style="text-align:center; padding:5px;">-</td>
          <td style="text-align:center; padding:5px;">-</td>
          <td style="text-align:center; padding:5px;">-</td>
          <td style="padding:5px;">Belum Dinilai</td>
          <td style="text-align:center; padding:5px;">DRAFT</td>
        </tr>
      `;
    }
  });

  const wordContent = `
    <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
    <head>
      <meta charset="utf-8">
      <title>Laporan Rekapitulasi Penilaian Kinerja PT ISS Indonesia</title>
      <style>
        body { font-family: Arial, sans-serif; font-size: 10pt; color: #0F172A; margin: 20px; }
        .header { text-align: center; border-bottom: 2px solid #00004C; padding-bottom: 10px; margin-bottom: 16px; }
        .header h1 { font-size: 15pt; margin: 0; color: #00004C; }
        .header h2 { font-size: 11pt; margin: 4px 0; color: #003399; }
        .header p { font-size: 9pt; margin: 0; color: #475569; }
        table { width: 100%; border-collapse: collapse; font-size: 9pt; margin-top: 14px; }
        th { background-color: #E2E8F0; color: #00004C; border: 1px solid #334155; padding: 6px; text-align: center; font-weight: bold; }
        td { border: 1px solid #334155; }
        .signatures { margin-top: 40px; width: 100%; }
        .sign-table { width: 100%; border: none; }
        .sign-table td { border: none; text-align: center; width: 50%; font-size: 9pt; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>PT ISS INDONESIA</h1>
        <h2>REKAPITULASI EVALUASI PENILAIAN KINERJA KARYAWAN CLEANING SERVICE</h2>
        <p>Unit Penempatan: Gedung Pemerintah Kota Tangerang Selatan (PEMDA Tangsel)</p>
      </div>
      <table style="border:none; margin-bottom:10px;">
        <tr style="border:none;">
          <td style="border:none; width:60%;">Periode Penilaian: <strong>${activePeriode.nama} (${activePeriode.kode})</strong></td>
          <td style="border:none; width:40%; text-align:right;">Tanggal Cetak: <strong>${tglCetak}</strong></td>
        </tr>
        <tr style="border:none;">
          <td style="border:none;">Total Personil: <strong>${db.karyawan.length} Karyawan CS</strong></td>
          <td style="border:none; text-align:right;">Unit Kerja: <strong>PEMDA Tangerang Selatan</strong></td>
        </tr>
      </table>
      <table>
        <thead>
          <tr>
            <th style="width:30px;">NO</th>
            <th style="width:80px;">NIK ISS</th>
            <th>NAMA KARYAWAN</th>
            <th style="width:80px;">JABATAN</th>
            <th style="width:55px;">DISIPLIN</th>
            <th style="width:55px;">KUALITAS</th>
            <th style="width:55px;">TGG JWB</th>
            <th style="width:55px;">KERJASAMA</th>
            <th style="width:65px;">NILAI AKHIR</th>
            <th style="width:45px;">GRADE</th>
            <th style="width:85px;">KATEGORI</th>
            <th style="width:55px;">STATUS</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>
      <div class="signatures">
        <table class="sign-table">
          <tr>
            <td>
              Mengetahui,<br><strong>Operation Manager ISS</strong><br><br><br><br>
              <u>( ......................................... )</u><br>NIP. ___________________
            </td>
            <td>
              Tangerang Selatan, ${tglCetak}<br><strong>Service Supervisor (SPV)</strong><br><br><br><br>
              <u><strong>SAYUTI</strong></u><br>NIK ISS. 51200
            </td>
          </tr>
        </table>
      </div>
    </body>
    </html>
  `;

  const blob = new Blob(['\uFEFF' + wordContent], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeName = 'Laporan_Evaluasi_Kinerja_ISS_' + activePeriode.nama.replace(/[^a-zA-Z0-9]/g, '_');
  a.href = url;
  a.download = safeName + '.doc';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  showToast('Laporan berhasil diekspor ke format Dokumen Word (.doc)', 'success');
}

function eksporLaporanGambar() {
  const db = getDb();
  const currentLaporanPeriodeId = Number(db.laporanPeriodeId || db.selectedPeriodeId || (db.periode[0] ? db.periode[0].id : 1));
  const activePeriode = db.periode.find(p => p.id === currentLaporanPeriodeId) || db.periode[0] || { nama: 'Periode Berjalan', kode: 'PER-2026-10' };
  const tglCetak = formatTanggalSekarangIndo();

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  
  const width = 1200;
  const rows = db.karyawan.length;
  const rowHeight = 28;
  const startY = 195;
  const height = startY + ((rows + 1) * rowHeight) + 160;
  
  canvas.width = width;
  canvas.height = height;
  
  // Background Putih
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  
  // Header Kop Surat
  ctx.fillStyle = '#00004C';
  ctx.font = 'bold 22px Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('PT ISS INDONESIA', width / 2, 45);
  
  ctx.fillStyle = '#003399';
  ctx.font = 'bold 15px Arial, sans-serif';
  ctx.fillText('REKAPITULASI EVALUASI PENILAIAN KINERJA KARYAWAN CLEANING SERVICE', width / 2, 75);
  
  ctx.fillStyle = '#64748B';
  ctx.font = '12px Arial, sans-serif';
  ctx.fillText('Unit Penempatan: Pusat Pemerintahan Kota Tangerang Selatan (PEMDA Tangsel)', width / 2, 98);
  
  // Garis Pembatas Kop
  ctx.strokeStyle = '#00004C';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(50, 115);
  ctx.lineTo(width - 50, 115);
  ctx.stroke();
  
  // Metadata Periode
  ctx.fillStyle = '#0F172A';
  ctx.font = '13px Arial, sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Periode Evaluasi : ' + activePeriode.nama + ' (' + activePeriode.kode + ')', 50, 145);
  ctx.fillText('Tanggal Cetak     : ' + tglCetak, 50, 168);
  
  ctx.textAlign = 'right';
  ctx.fillText('Total Karyawan : ' + rows + ' Personil CS', width - 50, 145);
  ctx.fillText('Unit Kerja       : PEMDA Tangsel', width - 50, 168);
  
  // Tabel Headers
  const colWidths = [45, 95, 230, 80, 80, 80, 80, 95, 65, 110, 80];
  const headers = ['NO', 'NIK ISS', 'NAMA KARYAWAN', 'DISIPLIN', 'KUALITAS', 'TGG JWB', 'KERJASAMA', 'NILAI AKHIR', 'GRADE', 'PREDIKAT', 'STATUS'];
  const startX = 50;
  
  // Header baris
  ctx.fillStyle = '#E2E8F0';
  ctx.fillRect(startX, startY, width - 100, rowHeight);
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 1;
  ctx.strokeRect(startX, startY, width - 100, rowHeight);
  
  let curX = startX;
  for (let c = 0; c < headers.length; c++) {
    const colW = colWidths[c];
    ctx.fillStyle = '#00004C';
    ctx.font = 'bold 11px Arial, sans-serif';
    ctx.textAlign = (c === 0 || c >= 3) ? 'center' : 'left';
    const textX = (c === 0 || c >= 3) ? (curX + colW / 2) : (curX + 8);
    ctx.fillText(headers[c], textX, startY + 18);
    ctx.strokeRect(curX, startY, colW, rowHeight);
    curX += colW;
  }
  
  // Data Baris Karyawan
  getSortedKaryawan(db).forEach((k, r) => {
    const p = db.penilaian.find(item => item.karyawanId === k.id && item.periodeId === currentLaporanPeriodeId);
    const rowY = startY + ((r + 1) * rowHeight);
    
    ctx.fillStyle = (r % 2 === 0) ? '#F8FAFC' : '#FFFFFF';
    ctx.fillRect(startX, rowY, width - 100, rowHeight);
    ctx.strokeRect(startX, rowY, width - 100, rowHeight);
    
    const rowData = [
      String(r + 1),
      k.nik,
      k.nama,
      p ? String(p.skorDisiplin) : '-',
      p ? String(p.skorKualitas) : '-',
      p ? String(p.skorTanggungJawab) : '-',
      p ? String(p.skorKerjasama) : '-',
      p ? p.nilaiAkhir.toFixed(2) : '-',
      p ? p.grade : '-',
      p ? p.kategori : 'Belum Dinilai',
      p ? p.status : 'DRAFT'
    ];
    
    let cellX = startX;
    for (let c = 0; c < rowData.length; c++) {
      const colW = colWidths[c];
      ctx.fillStyle = (c === 7) ? '#00004C' : '#0F172A';
      ctx.font = (c === 2 || c === 7 || c === 8) ? 'bold 11px Arial, sans-serif' : '11px Arial, sans-serif';
      ctx.textAlign = (c === 0 || c >= 3) ? 'center' : 'left';
      const textX = (c === 0 || c >= 3) ? (cellX + colW / 2) : (cellX + 8);
      ctx.fillText(rowData[c], textX, rowY + 18);
      ctx.strokeRect(cellX, rowY, colW, rowHeight);
      cellX += colW;
    }
  });
  
  // Tanda Tangan: Operation Manager ISS & Supervisor (Sayuti)
  const signY = startY + ((rows + 1) * rowHeight) + 40;
  ctx.fillStyle = '#0F172A';
  ctx.font = '12px Arial, sans-serif';
  ctx.textAlign = 'center';
  
  ctx.fillText('Mengetahui,', 180, signY);
  ctx.font = 'bold 12px Arial, sans-serif';
  ctx.fillText('Operation Manager ISS', 180, signY + 18);
  ctx.font = '12px Arial, sans-serif';
  ctx.fillText('( ......................................... )', 180, signY + 80);
  ctx.fillText('NIP. ___________________', 180, signY + 98);
  
  ctx.font = '12px Arial, sans-serif';
  ctx.fillText('Tangerang Selatan, ' + tglCetak, width - 180, signY);
  ctx.font = 'bold 12px Arial, sans-serif';
  ctx.fillText('Service Supervisor (SPV)', width - 180, signY + 18);
  ctx.fillText('SAYUTI', width - 180, signY + 80);
  ctx.font = '11px Arial, sans-serif';
  ctx.fillText('NIK ISS. 51200', width - 180, signY + 98);
  
  // Download file PNG
  const safeName = 'Laporan_Evaluasi_Kinerja_ISS_' + activePeriode.nama.replace(/[^a-zA-Z0-9]/g, '_');
  const link = document.createElement('a');
  link.download = safeName + '.png';
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  showToast('Laporan berhasil diekspor ke format Gambar (.png)', 'success');
}


// --- LOGIKA DROPDOWN MENU CETAK / EKSPOR LAPORAN ---
function toggleExportDropdown(event) {
  if (event) event.stopPropagation();
  const menu = document.getElementById('export-dropdown-menu');
  if (menu) {
    const isShown = (menu.style.display === 'block');
    menu.style.display = isShown ? 'none' : 'block';
  }
}

function closeExportDropdown() {
  const menu = document.getElementById('export-dropdown-menu');
  if (menu) menu.style.display = 'none';
}

function executeExport(type) {
  closeExportDropdown();
  if (type === 'pdf') {
    cetakLaporanPdf();
  } else if (type === 'excel') {
    eksporLaporanExcel();
  } else if (type === 'word') {
    eksporLaporanWord();
  } else if (type === 'gambar') {
    eksporLaporanGambar();
  }
}

// Tutup dropdown jika mengklik di luar area tombol
if (typeof window !== 'undefined') {
  document.addEventListener('click', (e) => {
    const wrapper = document.querySelector('.dropdown-export-wrapper');
    if (wrapper && !wrapper.contains(e.target)) {
      closeExportDropdown();
    }
  });
}
