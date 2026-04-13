// ===== Database PTN dan Jurusan dengan Passing Grade =====
// Data berdasarkan statistik UTBK-SNBT 3 tahun terakhir (2023-2025)

const PTN_DATABASE = {
    // ===== PULAU JAWA =====
    "Universitas Indonesia": {
        lokasi: "Depok, Jawa Barat",
        jurusan: {
            "Kedokteran": { pg: 720, daya_tampung: 150 },
            "Kedokteran Gigi": { pg: 695, daya_tampung: 80 },
            "Farmasi": { pg: 670, daya_tampung: 100 },
            "Ilmu Keperawatan": { pg: 620, daya_tampung: 120 },
            "Kesehatan Masyarakat": { pg: 610, daya_tampung: 150 },
            "Ilmu Gizi": { pg: 605, daya_tampung: 80 },
            "Teknik Elektro": { pg: 680, daya_tampung: 100 },
            "Teknik Mesin": { pg: 665, daya_tampung: 100 },
            "Teknik Sipil": { pg: 655, daya_tampung: 120 },
            "Teknik Kimia": { pg: 660, daya_tampung: 100 },
            "Teknik Metalurgi dan Material": { pg: 640, daya_tampung: 80 },
            "Teknik Industri": { pg: 670, daya_tampung: 90 },
            "Arsitektur": { pg: 650, daya_tampung: 80 },
            "Teknik Komputer": { pg: 675, daya_tampung: 70 },
            "Ilmu Komputer": { pg: 690, daya_tampung: 120 },
            "Sistem Informasi": { pg: 665, daya_tampung: 100 },
            "Akuntansi": { pg: 685, daya_tampung: 150 },
            "Manajemen": { pg: 680, daya_tampung: 180 },
            "Ilmu Ekonomi": { pg: 660, daya_tampung: 120 },
            "Ilmu Hukum": { pg: 670, daya_tampung: 200 },
            "Ilmu Komunikasi": { pg: 675, daya_tampung: 100 },
            "Ilmu Politik": { pg: 640, daya_tampung: 80 },
            "Hubungan Internasional": { pg: 665, daya_tampung: 80 },
            "Sosiologi": { pg: 620, daya_tampung: 80 },
            "Antropologi": { pg: 600, daya_tampung: 60 },
            "Kriminologi": { pg: 630, daya_tampung: 70 },
            "Ilmu Kesejahteraan Sosial": { pg: 610, daya_tampung: 60 },
            "Psikologi": { pg: 680, daya_tampung: 100 },
            "Sastra Indonesia": { pg: 600, daya_tampung: 80 },
            "Sastra Inggris": { pg: 640, daya_tampung: 80 },
            "Sastra Jepang": { pg: 635, daya_tampung: 60 },
            "Sastra Korea": { pg: 650, daya_tampung: 50 },
            "Sastra Cina": { pg: 620, daya_tampung: 50 },
            "Matematika": { pg: 620, daya_tampung: 80 },
            "Fisika": { pg: 600, daya_tampung: 80 },
            "Kimia": { pg: 610, daya_tampung: 80 },
            "Biologi": { pg: 615, daya_tampung: 80 },
            "Geografi": { pg: 605, daya_tampung: 70 }
        }
    },
    "Institut Teknologi Bandung": {
        lokasi: "Bandung, Jawa Barat",
        jurusan: {
            "FMIPA (Matematika, Fisika, Astronomi, Kimia)": { pg: 680, daya_tampung: 400 },
            "FITB (Teknik Geologi, Geodesi, Meteorologi)": { pg: 655, daya_tampung: 250 },
            "FTTM (Teknik Pertambangan, Perminyakan)": { pg: 660, daya_tampung: 200 },
            "FTSL (Teknik Sipil, Lingkungan)": { pg: 670, daya_tampung: 200 },
            "FTI (Teknik Mesin, Industri, Kimia)": { pg: 685, daya_tampung: 350 },
            "STEI (Teknik Elektro, Informatika)": { pg: 710, daya_tampung: 300 },
            "SITH (Biologi, Mikrobiologi)": { pg: 640, daya_tampung: 150 },
            "SF (Farmasi)": { pg: 680, daya_tampung: 100 },
            "FMPM (Kedokteran)": { pg: 715, daya_tampung: 75 },
            "FSRD (Desain, Seni Rupa)": { pg: 620, daya_tampung: 200 },
            "SAPPK (Arsitektur, Perencanaan Wilayah)": { pg: 665, daya_tampung: 150 },
            "SBM (Manajemen, Kewirausahaan)": { pg: 690, daya_tampung: 200 }
        }
    },
    "Universitas Gadjah Mada": {
        lokasi: "Yogyakarta",
        jurusan: {
            "Kedokteran": { pg: 715, daya_tampung: 150 },
            "Kedokteran Gigi": { pg: 690, daya_tampung: 80 },
            "Farmasi": { pg: 665, daya_tampung: 100 },
            "Ilmu Keperawatan": { pg: 615, daya_tampung: 100 },
            "Kesehatan Masyarakat": { pg: 605, daya_tampung: 120 },
            "Ilmu Gizi": { pg: 600, daya_tampung: 80 },
            "Teknik Elektro": { pg: 670, daya_tampung: 100 },
            "Teknik Mesin": { pg: 660, daya_tampung: 120 },
            "Teknik Sipil": { pg: 650, daya_tampung: 150 },
            "Teknik Kimia": { pg: 655, daya_tampung: 100 },
            "Teknik Industri": { pg: 665, daya_tampung: 80 },
            "Arsitektur": { pg: 640, daya_tampung: 80 },
            "Teknik Geologi": { pg: 635, daya_tampung: 80 },
            "Teknik Geodesi": { pg: 620, daya_tampung: 60 },
            "Ilmu Komputer": { pg: 680, daya_tampung: 100 },
            "Akuntansi": { pg: 675, daya_tampung: 150 },
            "Manajemen": { pg: 670, daya_tampung: 200 },
            "Ilmu Ekonomi": { pg: 655, daya_tampung: 100 },
            "Ilmu Hukum": { pg: 665, daya_tampung: 200 },
            "Ilmu Komunikasi": { pg: 670, daya_tampung: 80 },
            "Ilmu Politik": { pg: 635, daya_tampung: 60 },
            "Hubungan Internasional": { pg: 660, daya_tampung: 80 },
            "Sosiologi": { pg: 615, daya_tampung: 60 },
            "Psikologi": { pg: 675, daya_tampung: 100 },
            "Sastra Indonesia": { pg: 595, daya_tampung: 60 },
            "Sastra Inggris": { pg: 635, daya_tampung: 80 },
            "Matematika": { pg: 615, daya_tampung: 80 },
            "Fisika": { pg: 595, daya_tampung: 80 },
            "Kimia": { pg: 605, daya_tampung: 80 },
            "Biologi": { pg: 610, daya_tampung: 80 },
            "Teknologi Pangan": { pg: 630, daya_tampung: 80 },
            "Agribisnis": { pg: 600, daya_tampung: 100 },
            "Agroteknologi": { pg: 590, daya_tampung: 120 },
            "Kedokteran Hewan": { pg: 640, daya_tampung: 80 },
            "Kehutanan": { pg: 580, daya_tampung: 100 },
            "Perikanan": { pg: 570, daya_tampung: 80 }
        }
    },
    "Universitas Airlangga": {
        lokasi: "Surabaya, Jawa Timur",
        jurusan: {
            "Kedokteran": { pg: 700, daya_tampung: 150 },
            "Kedokteran Gigi": { pg: 680, daya_tampung: 80 },
            "Farmasi": { pg: 655, daya_tampung: 120 },
            "Ilmu Keperawatan": { pg: 605, daya_tampung: 120 },
            "Kesehatan Masyarakat": { pg: 595, daya_tampung: 150 },
            "Ilmu Gizi": { pg: 590, daya_tampung: 80 },
            "Kedokteran Hewan": { pg: 630, daya_tampung: 100 },
            "Akuntansi": { pg: 660, daya_tampung: 150 },
            "Manajemen": { pg: 655, daya_tampung: 200 },
            "Ilmu Ekonomi": { pg: 640, daya_tampung: 100 },
            "Ekonomi Syariah": { pg: 620, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 650, daya_tampung: 200 },
            "Ilmu Komunikasi": { pg: 655, daya_tampung: 80 },
            "Ilmu Politik": { pg: 620, daya_tampung: 60 },
            "Hubungan Internasional": { pg: 645, daya_tampung: 80 },
            "Sosiologi": { pg: 600, daya_tampung: 60 },
            "Antropologi": { pg: 580, daya_tampung: 50 },
            "Psikologi": { pg: 665, daya_tampung: 100 },
            "Sastra Indonesia": { pg: 585, daya_tampung: 60 },
            "Sastra Inggris": { pg: 625, daya_tampung: 80 },
            "Matematika": { pg: 605, daya_tampung: 60 },
            "Fisika": { pg: 585, daya_tampung: 60 },
            "Kimia": { pg: 595, daya_tampung: 60 },
            "Biologi": { pg: 600, daya_tampung: 60 },
            "Teknik Biomedis": { pg: 640, daya_tampung: 50 },
            "Sistem Informasi": { pg: 645, daya_tampung: 80 },
            "Teknik Lingkungan": { pg: 615, daya_tampung: 60 },
            "Teknologi Pangan": { pg: 620, daya_tampung: 80 },
            "Perikanan": { pg: 560, daya_tampung: 100 }
        }
    },
    "Institut Teknologi Sepuluh Nopember": {
        lokasi: "Surabaya, Jawa Timur",
        jurusan: {
            "Teknik Elektro": { pg: 670, daya_tampung: 150 },
            "Teknik Mesin": { pg: 660, daya_tampung: 150 },
            "Teknik Sipil": { pg: 650, daya_tampung: 150 },
            "Teknik Kimia": { pg: 655, daya_tampung: 120 },
            "Teknik Industri": { pg: 665, daya_tampung: 100 },
            "Teknik Informatika": { pg: 690, daya_tampung: 120 },
            "Sistem Informasi": { pg: 665, daya_tampung: 100 },
            "Teknik Perkapalan": { pg: 640, daya_tampung: 100 },
            "Teknik Kelautan": { pg: 625, daya_tampung: 80 },
            "Teknik Fisika": { pg: 640, daya_tampung: 80 },
            "Teknik Material": { pg: 630, daya_tampung: 80 },
            "Arsitektur": { pg: 635, daya_tampung: 80 },
            "Desain Produk": { pg: 620, daya_tampung: 60 },
            "Matematika": { pg: 610, daya_tampung: 80 },
            "Fisika": { pg: 590, daya_tampung: 80 },
            "Kimia": { pg: 600, daya_tampung: 80 },
            "Biologi": { pg: 595, daya_tampung: 60 },
            "Statistika": { pg: 640, daya_tampung: 80 },
            "Perencanaan Wilayah dan Kota": { pg: 615, daya_tampung: 60 },
            "Manajemen Bisnis": { pg: 650, daya_tampung: 100 }
        }
    },
    "Universitas Diponegoro": {
        lokasi: "Semarang, Jawa Tengah",
        jurusan: {
            "Kedokteran": { pg: 690, daya_tampung: 150 },
            "Kedokteran Gigi": { pg: 670, daya_tampung: 80 },
            "Farmasi": { pg: 640, daya_tampung: 100 },
            "Ilmu Keperawatan": { pg: 595, daya_tampung: 100 },
            "Kesehatan Masyarakat": { pg: 585, daya_tampung: 120 },
            "Ilmu Gizi": { pg: 580, daya_tampung: 80 },
            "Teknik Elektro": { pg: 650, daya_tampung: 100 },
            "Teknik Mesin": { pg: 640, daya_tampung: 120 },
            "Teknik Sipil": { pg: 635, daya_tampung: 150 },
            "Teknik Kimia": { pg: 640, daya_tampung: 100 },
            "Teknik Industri": { pg: 650, daya_tampung: 80 },
            "Arsitektur": { pg: 625, daya_tampung: 80 },
            "Teknik Perkapalan": { pg: 620, daya_tampung: 80 },
            "Teknik Geologi": { pg: 615, daya_tampung: 80 },
            "Teknik Informatika": { pg: 665, daya_tampung: 80 },
            "Akuntansi": { pg: 655, daya_tampung: 150 },
            "Manajemen": { pg: 650, daya_tampung: 180 },
            "Ilmu Ekonomi": { pg: 635, daya_tampung: 100 },
            "Ilmu Hukum": { pg: 645, daya_tampung: 200 },
            "Ilmu Komunikasi": { pg: 650, daya_tampung: 80 },
            "Hubungan Internasional": { pg: 640, daya_tampung: 80 },
            "Ilmu Pemerintahan": { pg: 620, daya_tampung: 80 },
            "Psikologi": { pg: 655, daya_tampung: 80 },
            "Sastra Indonesia": { pg: 575, daya_tampung: 60 },
            "Sastra Inggris": { pg: 615, daya_tampung: 80 },
            "Matematika": { pg: 595, daya_tampung: 60 },
            "Fisika": { pg: 575, daya_tampung: 60 },
            "Kimia": { pg: 585, daya_tampung: 60 },
            "Biologi": { pg: 590, daya_tampung: 60 },
            "Perikanan": { pg: 555, daya_tampung: 100 },
            "Peternakan": { pg: 550, daya_tampung: 80 }
        }
    },
    "Universitas Brawijaya": {
        lokasi: "Malang, Jawa Timur",
        jurusan: {
            "Kedokteran": { pg: 685, daya_tampung: 150 },
            "Kedokteran Gigi": { pg: 665, daya_tampung: 80 },
            "Farmasi": { pg: 635, daya_tampung: 100 },
            "Ilmu Keperawatan": { pg: 590, daya_tampung: 100 },
            "Ilmu Gizi": { pg: 575, daya_tampung: 80 },
            "Teknik Elektro": { pg: 645, daya_tampung: 120 },
            "Teknik Mesin": { pg: 635, daya_tampung: 150 },
            "Teknik Sipil": { pg: 630, daya_tampung: 150 },
            "Teknik Industri": { pg: 645, daya_tampung: 80 },
            "Arsitektur": { pg: 620, daya_tampung: 80 },
            "Teknik Informatika": { pg: 660, daya_tampung: 100 },
            "Sistem Informasi": { pg: 640, daya_tampung: 80 },
            "Akuntansi": { pg: 650, daya_tampung: 150 },
            "Manajemen": { pg: 645, daya_tampung: 200 },
            "Ilmu Ekonomi": { pg: 630, daya_tampung: 100 },
            "Ilmu Hukum": { pg: 640, daya_tampung: 200 },
            "Ilmu Komunikasi": { pg: 645, daya_tampung: 80 },
            "Hubungan Internasional": { pg: 635, daya_tampung: 80 },
            "Ilmu Politik": { pg: 610, daya_tampung: 60 },
            "Psikologi": { pg: 650, daya_tampung: 100 },
            "Sastra Indonesia": { pg: 570, daya_tampung: 60 },
            "Sastra Inggris": { pg: 610, daya_tampung: 80 },
            "Sastra Jepang": { pg: 605, daya_tampung: 60 },
            "Matematika": { pg: 590, daya_tampung: 60 },
            "Fisika": { pg: 570, daya_tampung: 60 },
            "Kimia": { pg: 580, daya_tampung: 60 },
            "Biologi": { pg: 585, daya_tampung: 60 },
            "Agribisnis": { pg: 575, daya_tampung: 100 },
            "Agroteknologi": { pg: 560, daya_tampung: 150 },
            "Peternakan": { pg: 545, daya_tampung: 100 },
            "Teknologi Pangan": { pg: 605, daya_tampung: 80 },
            "Perikanan": { pg: 550, daya_tampung: 100 }
        }
    },
    "Universitas Padjadjaran": {
        lokasi: "Bandung, Jawa Barat",
        jurusan: {
            "Kedokteran": { pg: 705, daya_tampung: 150 },
            "Kedokteran Gigi": { pg: 685, daya_tampung: 80 },
            "Farmasi": { pg: 660, daya_tampung: 100 },
            "Ilmu Keperawatan": { pg: 610, daya_tampung: 100 },
            "Kesehatan Masyarakat": { pg: 600, daya_tampung: 120 },
            "Ilmu Gizi": { pg: 595, daya_tampung: 80 },
            "Psikologi": { pg: 670, daya_tampung: 100 },
            "Akuntansi": { pg: 665, daya_tampung: 150 },
            "Manajemen": { pg: 660, daya_tampung: 180 },
            "Ilmu Ekonomi": { pg: 645, daya_tampung: 100 },
            "Ilmu Hukum": { pg: 655, daya_tampung: 200 },
            "Ilmu Komunikasi": { pg: 665, daya_tampung: 80 },
            "Jurnalistik": { pg: 640, daya_tampung: 60 },
            "Hubungan Masyarakat": { pg: 645, daya_tampung: 60 },
            "Hubungan Internasional": { pg: 655, daya_tampung: 80 },
            "Ilmu Politik": { pg: 625, daya_tampung: 60 },
            "Sosiologi": { pg: 605, daya_tampung: 60 },
            "Administrasi Publik": { pg: 630, daya_tampung: 80 },
            "Sastra Indonesia": { pg: 590, daya_tampung: 60 },
            "Sastra Inggris": { pg: 630, daya_tampung: 80 },
            "Sastra Jepang": { pg: 625, daya_tampung: 60 },
            "Matematika": { pg: 610, daya_tampung: 60 },
            "Fisika": { pg: 590, daya_tampung: 60 },
            "Kimia": { pg: 600, daya_tampung: 60 },
            "Biologi": { pg: 605, daya_tampung: 60 },
            "Statistika": { pg: 625, daya_tampung: 60 },
            "Geofisika": { pg: 595, daya_tampung: 50 },
            "Teknik Geologi": { pg: 620, daya_tampung: 60 },
            "Teknik Informatika": { pg: 655, daya_tampung: 80 },
            "Agribisnis": { pg: 590, daya_tampung: 80 },
            "Peternakan": { pg: 560, daya_tampung: 80 },
            "Perikanan": { pg: 565, daya_tampung: 80 }
        }
    },
    "Universitas Sebelas Maret": {
        lokasi: "Surakarta, Jawa Tengah",
        jurusan: {
            "Kedokteran": { pg: 680, daya_tampung: 120 },
            "Kedokteran Gigi": { pg: 660, daya_tampung: 60 },
            "Farmasi": { pg: 630, daya_tampung: 80 },
            "Ilmu Keperawatan": { pg: 585, daya_tampung: 80 },
            "Teknik Elektro": { pg: 635, daya_tampung: 100 },
            "Teknik Mesin": { pg: 625, daya_tampung: 120 },
            "Teknik Sipil": { pg: 620, daya_tampung: 120 },
            "Teknik Kimia": { pg: 625, daya_tampung: 80 },
            "Teknik Industri": { pg: 635, daya_tampung: 80 },
            "Arsitektur": { pg: 610, daya_tampung: 60 },
            "Teknik Informatika": { pg: 650, daya_tampung: 80 },
            "Akuntansi": { pg: 640, daya_tampung: 120 },
            "Manajemen": { pg: 635, daya_tampung: 150 },
            "Ilmu Ekonomi": { pg: 620, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 630, daya_tampung: 150 },
            "Ilmu Komunikasi": { pg: 640, daya_tampung: 80 },
            "Hubungan Internasional": { pg: 630, daya_tampung: 60 },
            "Psikologi": { pg: 645, daya_tampung: 80 },
            "Pendidikan Dokter": { pg: 680, daya_tampung: 120 }
        }
    },
    "Universitas Jember": {
        lokasi: "Jember, Jawa Timur",
        jurusan: {
            "Kedokteran": { pg: 665, daya_tampung: 100 },
            "Kedokteran Gigi": { pg: 645, daya_tampung: 60 },
            "Farmasi": { pg: 615, daya_tampung: 80 },
            "Ilmu Keperawatan": { pg: 570, daya_tampung: 80 },
            "Kesehatan Masyarakat": { pg: 560, daya_tampung: 100 },
            "Teknik Elektro": { pg: 610, daya_tampung: 80 },
            "Teknik Mesin": { pg: 600, daya_tampung: 100 },
            "Teknik Sipil": { pg: 595, daya_tampung: 100 },
            "Teknik Informatika": { pg: 630, daya_tampung: 80 },
            "Sistem Informasi": { pg: 615, daya_tampung: 60 },
            "Akuntansi": { pg: 620, daya_tampung: 100 },
            "Manajemen": { pg: 615, daya_tampung: 150 },
            "Ilmu Ekonomi": { pg: 600, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 610, daya_tampung: 150 },
            "Ilmu Komunikasi": { pg: 615, daya_tampung: 60 },
            "Hubungan Internasional": { pg: 610, daya_tampung: 60 },
            "Agribisnis": { pg: 565, daya_tampung: 100 },
            "Agroteknologi": { pg: 550, daya_tampung: 150 }
        }
    },

    // ===== SUMATERA =====
    "Universitas Sumatera Utara": {
        lokasi: "Medan, Sumatera Utara",
        jurusan: {
            "Kedokteran": { pg: 680, daya_tampung: 150 },
            "Kedokteran Gigi": { pg: 660, daya_tampung: 80 },
            "Farmasi": { pg: 630, daya_tampung: 100 },
            "Ilmu Keperawatan": { pg: 580, daya_tampung: 100 },
            "Kesehatan Masyarakat": { pg: 570, daya_tampung: 120 },
            "Teknik Elektro": { pg: 635, daya_tampung: 100 },
            "Teknik Mesin": { pg: 625, daya_tampung: 120 },
            "Teknik Sipil": { pg: 620, daya_tampung: 150 },
            "Teknik Kimia": { pg: 625, daya_tampung: 80 },
            "Teknik Industri": { pg: 630, daya_tampung: 80 },
            "Arsitektur": { pg: 610, daya_tampung: 60 },
            "Teknik Informatika": { pg: 650, daya_tampung: 80 },
            "Akuntansi": { pg: 640, daya_tampung: 120 },
            "Manajemen": { pg: 635, daya_tampung: 150 },
            "Ilmu Ekonomi": { pg: 620, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 630, daya_tampung: 180 },
            "Ilmu Komunikasi": { pg: 635, daya_tampung: 80 },
            "Psikologi": { pg: 640, daya_tampung: 80 },
            "Sastra Inggris": { pg: 605, daya_tampung: 60 }
        }
    },
    "Universitas Andalas": {
        lokasi: "Padang, Sumatera Barat",
        jurusan: {
            "Kedokteran": { pg: 675, daya_tampung: 120 },
            "Kedokteran Gigi": { pg: 655, daya_tampung: 60 },
            "Farmasi": { pg: 625, daya_tampung: 80 },
            "Ilmu Keperawatan": { pg: 575, daya_tampung: 80 },
            "Kesehatan Masyarakat": { pg: 565, daya_tampung: 100 },
            "Teknik Elektro": { pg: 625, daya_tampung: 80 },
            "Teknik Mesin": { pg: 615, daya_tampung: 100 },
            "Teknik Sipil": { pg: 610, daya_tampung: 120 },
            "Teknik Industri": { pg: 620, daya_tampung: 60 },
            "Teknik Informatika": { pg: 640, daya_tampung: 60 },
            "Sistem Informasi": { pg: 625, daya_tampung: 60 },
            "Akuntansi": { pg: 630, daya_tampung: 100 },
            "Manajemen": { pg: 625, daya_tampung: 150 },
            "Ilmu Ekonomi": { pg: 610, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 620, daya_tampung: 150 },
            "Ilmu Komunikasi": { pg: 625, daya_tampung: 60 },
            "Hubungan Internasional": { pg: 620, daya_tampung: 50 },
            "Psikologi": { pg: 630, daya_tampung: 60 }
        }
    },
    "Universitas Sriwijaya": {
        lokasi: "Palembang, Sumatera Selatan",
        jurusan: {
            "Kedokteran": { pg: 670, daya_tampung: 120 },
            "Kedokteran Gigi": { pg: 650, daya_tampung: 60 },
            "Farmasi": { pg: 620, daya_tampung: 80 },
            "Ilmu Keperawatan": { pg: 570, daya_tampung: 80 },
            "Kesehatan Masyarakat": { pg: 560, daya_tampung: 100 },
            "Teknik Elektro": { pg: 620, daya_tampung: 80 },
            "Teknik Mesin": { pg: 610, daya_tampung: 100 },
            "Teknik Sipil": { pg: 605, daya_tampung: 120 },
            "Teknik Kimia": { pg: 610, daya_tampung: 80 },
            "Teknik Pertambangan": { pg: 615, daya_tampung: 80 },
            "Teknik Informatika": { pg: 635, daya_tampung: 60 },
            "Sistem Informasi": { pg: 620, daya_tampung: 60 },
            "Akuntansi": { pg: 625, daya_tampung: 100 },
            "Manajemen": { pg: 620, daya_tampung: 150 },
            "Ilmu Ekonomi": { pg: 605, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 615, daya_tampung: 150 },
            "Ilmu Komunikasi": { pg: 620, daya_tampung: 60 },
            "Psikologi": { pg: 625, daya_tampung: 60 }
        }
    },
    "Universitas Riau": {
        lokasi: "Pekanbaru, Riau",
        jurusan: {
            "Kedokteran": { pg: 660, daya_tampung: 100 },
            "Ilmu Keperawatan": { pg: 565, daya_tampung: 80 },
            "Teknik Elektro": { pg: 605, daya_tampung: 80 },
            "Teknik Mesin": { pg: 595, daya_tampung: 100 },
            "Teknik Sipil": { pg: 590, daya_tampung: 100 },
            "Teknik Kimia": { pg: 595, daya_tampung: 60 },
            "Teknik Informatika": { pg: 620, daya_tampung: 60 },
            "Akuntansi": { pg: 610, daya_tampung: 80 },
            "Manajemen": { pg: 605, daya_tampung: 120 },
            "Ilmu Hukum": { pg: 600, daya_tampung: 120 },
            "Ilmu Komunikasi": { pg: 605, daya_tampung: 60 },
            "Hubungan Internasional": { pg: 600, daya_tampung: 50 }
        }
    },
    "Universitas Lampung": {
        lokasi: "Bandar Lampung, Lampung",
        jurusan: {
            "Kedokteran": { pg: 665, daya_tampung: 100 },
            "Ilmu Keperawatan": { pg: 560, daya_tampung: 80 },
            "Teknik Elektro": { pg: 600, daya_tampung: 80 },
            "Teknik Mesin": { pg: 590, daya_tampung: 100 },
            "Teknik Sipil": { pg: 585, daya_tampung: 100 },
            "Teknik Informatika": { pg: 615, daya_tampung: 60 },
            "Akuntansi": { pg: 605, daya_tampung: 80 },
            "Manajemen": { pg: 600, daya_tampung: 120 },
            "Ilmu Hukum": { pg: 595, daya_tampung: 120 },
            "Ilmu Komunikasi": { pg: 600, daya_tampung: 60 },
            "Agribisnis": { pg: 555, daya_tampung: 80 }
        }
    },
    "Universitas Syiah Kuala": {
        lokasi: "Banda Aceh, Aceh",
        jurusan: {
            "Kedokteran": { pg: 665, daya_tampung: 100 },
            "Kedokteran Gigi": { pg: 645, daya_tampung: 50 },
            "Farmasi": { pg: 610, daya_tampung: 60 },
            "Ilmu Keperawatan": { pg: 555, daya_tampung: 80 },
            "Teknik Elektro": { pg: 600, daya_tampung: 60 },
            "Teknik Mesin": { pg: 590, daya_tampung: 80 },
            "Teknik Sipil": { pg: 585, daya_tampung: 100 },
            "Teknik Kimia": { pg: 590, daya_tampung: 60 },
            "Teknik Informatika": { pg: 615, daya_tampung: 60 },
            "Akuntansi": { pg: 605, daya_tampung: 80 },
            "Manajemen": { pg: 600, daya_tampung: 100 },
            "Ilmu Hukum": { pg: 595, daya_tampung: 120 },
            "Ilmu Komunikasi": { pg: 600, daya_tampung: 50 },
            "Kedokteran Hewan": { pg: 605, daya_tampung: 60 }
        }
    },
    "Universitas Jambi": {
        lokasi: "Jambi",
        jurusan: {
            "Kedokteran": { pg: 655, daya_tampung: 80 },
            "Ilmu Keperawatan": { pg: 550, daya_tampung: 60 },
            "Teknik Elektro": { pg: 585, daya_tampung: 60 },
            "Teknik Sipil": { pg: 575, daya_tampung: 80 },
            "Teknik Informatika": { pg: 600, daya_tampung: 50 },
            "Akuntansi": { pg: 590, daya_tampung: 60 },
            "Manajemen": { pg: 585, daya_tampung: 100 },
            "Ilmu Hukum": { pg: 580, daya_tampung: 100 }
        }
    },
    "Universitas Bengkulu": {
        lokasi: "Bengkulu",
        jurusan: {
            "Kedokteran": { pg: 650, daya_tampung: 80 },
            "Ilmu Keperawatan": { pg: 545, daya_tampung: 60 },
            "Teknik Elektro": { pg: 575, daya_tampung: 50 },
            "Teknik Sipil": { pg: 565, daya_tampung: 80 },
            "Teknik Informatika": { pg: 590, daya_tampung: 50 },
            "Akuntansi": { pg: 580, daya_tampung: 60 },
            "Manajemen": { pg: 575, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 570, daya_tampung: 100 }
        }
    },

    // ===== KALIMANTAN =====
    "Universitas Lambung Mangkurat": {
        lokasi: "Banjarmasin, Kalimantan Selatan",
        jurusan: {
            "Kedokteran": { pg: 660, daya_tampung: 100 },
            "Kedokteran Gigi": { pg: 640, daya_tampung: 50 },
            "Farmasi": { pg: 605, daya_tampung: 60 },
            "Ilmu Keperawatan": { pg: 555, daya_tampung: 60 },
            "Teknik Elektro": { pg: 590, daya_tampung: 60 },
            "Teknik Mesin": { pg: 580, daya_tampung: 80 },
            "Teknik Sipil": { pg: 575, daya_tampung: 80 },
            "Teknik Pertambangan": { pg: 590, daya_tampung: 60 },
            "Teknik Informatika": { pg: 605, daya_tampung: 50 },
            "Akuntansi": { pg: 595, daya_tampung: 60 },
            "Manajemen": { pg: 590, daya_tampung: 100 },
            "Ilmu Hukum": { pg: 585, daya_tampung: 100 },
            "Ilmu Komunikasi": { pg: 590, daya_tampung: 50 }
        }
    },
    "Universitas Mulawarman": {
        lokasi: "Samarinda, Kalimantan Timur",
        jurusan: {
            "Kedokteran": { pg: 655, daya_tampung: 100 },
            "Farmasi": { pg: 600, daya_tampung: 60 },
            "Ilmu Keperawatan": { pg: 550, daya_tampung: 60 },
            "Kesehatan Masyarakat": { pg: 545, daya_tampung: 80 },
            "Teknik Elektro": { pg: 585, daya_tampung: 60 },
            "Teknik Mesin": { pg: 575, daya_tampung: 80 },
            "Teknik Sipil": { pg: 570, daya_tampung: 100 },
            "Teknik Pertambangan": { pg: 585, daya_tampung: 80 },
            "Teknik Informatika": { pg: 600, daya_tampung: 50 },
            "Akuntansi": { pg: 590, daya_tampung: 60 },
            "Manajemen": { pg: 585, daya_tampung: 100 },
            "Ilmu Hukum": { pg: 580, daya_tampung: 100 },
            "Kehutanan": { pg: 545, daya_tampung: 80 }
        }
    },
    "Universitas Tanjungpura": {
        lokasi: "Pontianak, Kalimantan Barat",
        jurusan: {
            "Kedokteran": { pg: 655, daya_tampung: 80 },
            "Ilmu Keperawatan": { pg: 545, daya_tampung: 60 },
            "Teknik Elektro": { pg: 580, daya_tampung: 60 },
            "Teknik Mesin": { pg: 570, daya_tampung: 80 },
            "Teknik Sipil": { pg: 565, daya_tampung: 80 },
            "Teknik Informatika": { pg: 595, daya_tampung: 50 },
            "Akuntansi": { pg: 585, daya_tampung: 60 },
            "Manajemen": { pg: 580, daya_tampung: 100 },
            "Ilmu Hukum": { pg: 575, daya_tampung: 100 }
        }
    },
    "Universitas Palangka Raya": {
        lokasi: "Palangka Raya, Kalimantan Tengah",
        jurusan: {
            "Kedokteran": { pg: 645, daya_tampung: 60 },
            "Ilmu Keperawatan": { pg: 535, daya_tampung: 50 },
            "Teknik Sipil": { pg: 555, daya_tampung: 60 },
            "Teknik Informatika": { pg: 580, daya_tampung: 40 },
            "Akuntansi": { pg: 570, daya_tampung: 50 },
            "Manajemen": { pg: 565, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 560, daya_tampung: 80 },
            "Kehutanan": { pg: 530, daya_tampung: 80 }
        }
    },

    // ===== SULAWESI =====
    "Universitas Hasanuddin": {
        lokasi: "Makassar, Sulawesi Selatan",
        jurusan: {
            "Kedokteran": { pg: 685, daya_tampung: 150 },
            "Kedokteran Gigi": { pg: 665, daya_tampung: 80 },
            "Farmasi": { pg: 635, daya_tampung: 100 },
            "Ilmu Keperawatan": { pg: 585, daya_tampung: 100 },
            "Kesehatan Masyarakat": { pg: 575, daya_tampung: 120 },
            "Teknik Elektro": { pg: 640, daya_tampung: 100 },
            "Teknik Mesin": { pg: 630, daya_tampung: 120 },
            "Teknik Sipil": { pg: 625, daya_tampung: 150 },
            "Teknik Industri": { pg: 635, daya_tampung: 80 },
            "Teknik Perkapalan": { pg: 610, daya_tampung: 80 },
            "Teknik Informatika": { pg: 650, daya_tampung: 80 },
            "Sistem Informasi": { pg: 630, daya_tampung: 60 },
            "Akuntansi": { pg: 645, daya_tampung: 120 },
            "Manajemen": { pg: 640, daya_tampung: 150 },
            "Ilmu Ekonomi": { pg: 625, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 635, daya_tampung: 180 },
            "Ilmu Komunikasi": { pg: 640, daya_tampung: 80 },
            "Hubungan Internasional": { pg: 635, daya_tampung: 60 },
            "Psikologi": { pg: 645, daya_tampung: 80 }
        }
    },
    "Universitas Sam Ratulangi": {
        lokasi: "Manado, Sulawesi Utara",
        jurusan: {
            "Kedokteran": { pg: 665, daya_tampung: 100 },
            "Kedokteran Gigi": { pg: 645, daya_tampung: 50 },
            "Farmasi": { pg: 610, daya_tampung: 60 },
            "Ilmu Keperawatan": { pg: 560, daya_tampung: 80 },
            "Kesehatan Masyarakat": { pg: 550, daya_tampung: 80 },
            "Teknik Elektro": { pg: 600, daya_tampung: 60 },
            "Teknik Mesin": { pg: 590, daya_tampung: 80 },
            "Teknik Sipil": { pg: 585, daya_tampung: 100 },
            "Teknik Informatika": { pg: 615, daya_tampung: 50 },
            "Akuntansi": { pg: 605, daya_tampung: 60 },
            "Manajemen": { pg: 600, daya_tampung: 100 },
            "Ilmu Hukum": { pg: 595, daya_tampung: 100 },
            "Ilmu Komunikasi": { pg: 600, daya_tampung: 50 }
        }
    },
    "Universitas Tadulako": {
        lokasi: "Palu, Sulawesi Tengah",
        jurusan: {
            "Kedokteran": { pg: 650, daya_tampung: 80 },
            "Ilmu Keperawatan": { pg: 545, daya_tampung: 60 },
            "Teknik Elektro": { pg: 575, daya_tampung: 50 },
            "Teknik Sipil": { pg: 565, daya_tampung: 80 },
            "Teknik Informatika": { pg: 590, daya_tampung: 40 },
            "Akuntansi": { pg: 580, daya_tampung: 60 },
            "Manajemen": { pg: 575, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 570, daya_tampung: 100 }
        }
    },
    "Universitas Halu Oleo": {
        lokasi: "Kendari, Sulawesi Tenggara",
        jurusan: {
            "Kedokteran": { pg: 645, daya_tampung: 80 },
            "Farmasi": { pg: 595, daya_tampung: 50 },
            "Ilmu Keperawatan": { pg: 540, daya_tampung: 60 },
            "Teknik Elektro": { pg: 570, daya_tampung: 50 },
            "Teknik Sipil": { pg: 560, daya_tampung: 80 },
            "Teknik Pertambangan": { pg: 575, daya_tampung: 60 },
            "Teknik Informatika": { pg: 585, daya_tampung: 40 },
            "Akuntansi": { pg: 575, daya_tampung: 60 },
            "Manajemen": { pg: 570, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 565, daya_tampung: 100 }
        }
    },

    // ===== BALI & NUSA TENGGARA =====
    "Universitas Udayana": {
        lokasi: "Denpasar, Bali",
        jurusan: {
            "Kedokteran": { pg: 680, daya_tampung: 120 },
            "Kedokteran Gigi": { pg: 660, daya_tampung: 60 },
            "Farmasi": { pg: 630, daya_tampung: 80 },
            "Ilmu Keperawatan": { pg: 580, daya_tampung: 80 },
            "Kesehatan Masyarakat": { pg: 570, daya_tampung: 100 },
            "Kedokteran Hewan": { pg: 620, daya_tampung: 80 },
            "Teknik Elektro": { pg: 630, daya_tampung: 80 },
            "Teknik Mesin": { pg: 620, daya_tampung: 100 },
            "Teknik Sipil": { pg: 615, daya_tampung: 120 },
            "Teknik Informatika": { pg: 645, daya_tampung: 60 },
            "Akuntansi": { pg: 635, daya_tampung: 100 },
            "Manajemen": { pg: 630, daya_tampung: 150 },
            "Ilmu Hukum": { pg: 625, daya_tampung: 150 },
            "Ilmu Komunikasi": { pg: 630, daya_tampung: 60 },
            "Hubungan Internasional": { pg: 625, daya_tampung: 50 },
            "Psikologi": { pg: 635, daya_tampung: 60 },
            "Pariwisata": { pg: 610, daya_tampung: 100 }
        }
    },
    "Universitas Mataram": {
        lokasi: "Mataram, Nusa Tenggara Barat",
        jurusan: {
            "Kedokteran": { pg: 660, daya_tampung: 80 },
            "Farmasi": { pg: 605, daya_tampung: 60 },
            "Ilmu Keperawatan": { pg: 550, daya_tampung: 60 },
            "Teknik Elektro": { pg: 590, daya_tampung: 60 },
            "Teknik Mesin": { pg: 580, daya_tampung: 80 },
            "Teknik Sipil": { pg: 575, daya_tampung: 100 },
            "Teknik Informatika": { pg: 605, daya_tampung: 50 },
            "Akuntansi": { pg: 595, daya_tampung: 60 },
            "Manajemen": { pg: 590, daya_tampung: 100 },
            "Ilmu Hukum": { pg: 585, daya_tampung: 100 }
        }
    },
    "Universitas Nusa Cendana": {
        lokasi: "Kupang, Nusa Tenggara Timur",
        jurusan: {
            "Kedokteran": { pg: 650, daya_tampung: 80 },
            "Ilmu Keperawatan": { pg: 540, daya_tampung: 60 },
            "Teknik Elektro": { pg: 575, daya_tampung: 50 },
            "Teknik Sipil": { pg: 565, daya_tampung: 80 },
            "Teknik Informatika": { pg: 590, daya_tampung: 40 },
            "Akuntansi": { pg: 580, daya_tampung: 60 },
            "Manajemen": { pg: 575, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 570, daya_tampung: 100 },
            "Kedokteran Hewan": { pg: 590, daya_tampung: 50 }
        }
    },

    // ===== MALUKU & PAPUA =====
    "Universitas Pattimura": {
        lokasi: "Ambon, Maluku",
        jurusan: {
            "Kedokteran": { pg: 640, daya_tampung: 60 },
            "Ilmu Keperawatan": { pg: 530, daya_tampung: 50 },
            "Teknik Sipil": { pg: 555, daya_tampung: 60 },
            "Teknik Informatika": { pg: 575, daya_tampung: 40 },
            "Akuntansi": { pg: 565, daya_tampung: 50 },
            "Manajemen": { pg: 560, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 555, daya_tampung: 80 }
        }
    },
    "Universitas Cenderawasih": {
        lokasi: "Jayapura, Papua",
        jurusan: {
            "Kedokteran": { pg: 635, daya_tampung: 60 },
            "Ilmu Keperawatan": { pg: 525, daya_tampung: 50 },
            "Teknik Sipil": { pg: 550, daya_tampung: 60 },
            "Teknik Informatika": { pg: 570, daya_tampung: 40 },
            "Akuntansi": { pg: 560, daya_tampung: 50 },
            "Manajemen": { pg: 555, daya_tampung: 80 },
            "Ilmu Hukum": { pg: 550, daya_tampung: 80 }
        }
    },
    "Universitas Khairun": {
        lokasi: "Ternate, Maluku Utara",
        jurusan: {
            "Kedokteran": { pg: 630, daya_tampung: 50 },
            "Ilmu Keperawatan": { pg: 520, daya_tampung: 40 },
            "Teknik Sipil": { pg: 545, daya_tampung: 50 },
            "Teknik Informatika": { pg: 565, daya_tampung: 30 },
            "Akuntansi": { pg: 555, daya_tampung: 40 },
            "Manajemen": { pg: 550, daya_tampung: 60 },
            "Ilmu Hukum": { pg: 545, daya_tampung: 60 }
        }
    },

    // ===== PTN LAINNYA =====
    "Universitas Negeri Jakarta": {
        lokasi: "Jakarta",
        jurusan: {
            "Pendidikan Dokter": { pg: 670, daya_tampung: 80 },
            "Psikologi": { pg: 650, daya_tampung: 80 },
            "Teknik Elektro": { pg: 630, daya_tampung: 60 },
            "Teknik Mesin": { pg: 620, daya_tampung: 80 },
            "Teknik Sipil": { pg: 615, daya_tampung: 80 },
            "Teknik Informatika": { pg: 645, daya_tampung: 60 },
            "Akuntansi": { pg: 635, daya_tampung: 80 },
            "Manajemen": { pg: 630, daya_tampung: 100 },
            "Ilmu Komunikasi": { pg: 640, daya_tampung: 60 },
            "Pendidikan Bahasa Inggris": { pg: 620, daya_tampung: 100 },
            "Pendidikan Matematika": { pg: 605, daya_tampung: 100 }
        }
    },
    "Universitas Pendidikan Indonesia": {
        lokasi: "Bandung, Jawa Barat",
        jurusan: {
            "Psikologi": { pg: 645, daya_tampung: 80 },
            "Teknik Elektro": { pg: 625, daya_tampung: 60 },
            "Teknik Sipil": { pg: 610, daya_tampung: 80 },
            "Teknik Informatika": { pg: 640, daya_tampung: 60 },
            "Akuntansi": { pg: 630, daya_tampung: 80 },
            "Manajemen": { pg: 625, daya_tampung: 100 },
            "Ilmu Komunikasi": { pg: 635, daya_tampung: 60 },
            "Pendidikan Bahasa Inggris": { pg: 615, daya_tampung: 100 },
            "Pendidikan Matematika": { pg: 600, daya_tampung: 100 },
            "Pendidikan Guru SD": { pg: 595, daya_tampung: 150 }
        }
    },
    "Universitas Negeri Yogyakarta": {
        lokasi: "Yogyakarta",
        jurusan: {
            "Psikologi": { pg: 640, daya_tampung: 80 },
            "Teknik Elektro": { pg: 620, daya_tampung: 60 },
            "Teknik Sipil": { pg: 605, daya_tampung: 80 },
            "Teknik Informatika": { pg: 635, daya_tampung: 60 },
            "Akuntansi": { pg: 625, daya_tampung: 80 },
            "Manajemen": { pg: 620, daya_tampung: 100 },
            "Ilmu Komunikasi": { pg: 630, daya_tampung: 60 },
            "Pendidikan Bahasa Inggris": { pg: 610, daya_tampung: 100 },
            "Pendidikan Matematika": { pg: 595, daya_tampung: 100 }
        }
    },
    "Universitas Negeri Malang": {
        lokasi: "Malang, Jawa Timur",
        jurusan: {
            "Psikologi": { pg: 635, daya_tampung: 80 },
            "Teknik Elektro": { pg: 615, daya_tampung: 60 },
            "Teknik Sipil": { pg: 600, daya_tampung: 80 },
            "Teknik Informatika": { pg: 630, daya_tampung: 60 },
            "Akuntansi": { pg: 620, daya_tampung: 80 },
            "Manajemen": { pg: 615, daya_tampung: 100 },
            "Ilmu Komunikasi": { pg: 625, daya_tampung: 60 },
            "Pendidikan Bahasa Inggris": { pg: 605, daya_tampung: 100 },
            "Pendidikan Matematika": { pg: 590, daya_tampung: 100 },
            "Sastra Inggris": { pg: 600, daya_tampung: 80 }
        }
    },
    "Universitas Negeri Semarang": {
        lokasi: "Semarang, Jawa Tengah",
        jurusan: {
            "Psikologi": { pg: 630, daya_tampung: 60 },
            "Teknik Elektro": { pg: 610, daya_tampung: 60 },
            "Teknik Sipil": { pg: 595, daya_tampung: 80 },
            "Teknik Informatika": { pg: 625, daya_tampung: 60 },
            "Akuntansi": { pg: 615, daya_tampung: 80 },
            "Manajemen": { pg: 610, daya_tampung: 100 },
            "Ilmu Hukum": { pg: 605, daya_tampung: 100 },
            "Pendidikan Bahasa Inggris": { pg: 600, daya_tampung: 100 }
        }
    },
    "Universitas Negeri Surabaya": {
        lokasi: "Surabaya, Jawa Timur",
        jurusan: {
            "Psikologi": { pg: 635, daya_tampung: 60 },
            "Teknik Elektro": { pg: 615, daya_tampung: 60 },
            "Teknik Sipil": { pg: 600, daya_tampung: 80 },
            "Teknik Informatika": { pg: 630, daya_tampung: 60 },
            "Akuntansi": { pg: 620, daya_tampung: 80 },
            "Manajemen": { pg: 615, daya_tampung: 100 },
            "Ilmu Komunikasi": { pg: 625, daya_tampung: 60 },
            "Pendidikan Bahasa Inggris": { pg: 605, daya_tampung: 100 }
        }
    },
    "Universitas Negeri Medan": {
        lokasi: "Medan, Sumatera Utara",
        jurusan: {
            "Psikologi": { pg: 620, daya_tampung: 60 },
            "Teknik Elektro": { pg: 600, daya_tampung: 60 },
            "Teknik Sipil": { pg: 585, daya_tampung: 80 },
            "Teknik Informatika": { pg: 615, daya_tampung: 50 },
            "Akuntansi": { pg: 605, daya_tampung: 60 },
            "Manajemen": { pg: 600, daya_tampung: 80 },
            "Pendidikan Bahasa Inggris": { pg: 590, daya_tampung: 80 }
        }
    },
    "Universitas Negeri Padang": {
        lokasi: "Padang, Sumatera Barat",
        jurusan: {
            "Psikologi": { pg: 615, daya_tampung: 60 },
            "Teknik Elektro": { pg: 595, daya_tampung: 60 },
            "Teknik Sipil": { pg: 580, daya_tampung: 80 },
            "Teknik Informatika": { pg: 610, daya_tampung: 50 },
            "Akuntansi": { pg: 600, daya_tampung: 60 },
            "Manajemen": { pg: 595, daya_tampung: 80 },
            "Pendidikan Bahasa Inggris": { pg: 585, daya_tampung: 80 }
        }
    },
    "Universitas Negeri Makassar": {
        lokasi: "Makassar, Sulawesi Selatan",
        jurusan: {
            "Psikologi": { pg: 620, daya_tampung: 60 },
            "Teknik Elektro": { pg: 600, daya_tampung: 60 },
            "Teknik Sipil": { pg: 585, daya_tampung: 80 },
            "Teknik Informatika": { pg: 615, daya_tampung: 50 },
            "Akuntansi": { pg: 605, daya_tampung: 60 },
            "Manajemen": { pg: 600, daya_tampung: 80 },
            "Pendidikan Bahasa Inggris": { pg: 590, daya_tampung: 80 }
        }
    },
    "Universitas Negeri Manado": {
        lokasi: "Manado, Sulawesi Utara",
        jurusan: {
            "Psikologi": { pg: 600, daya_tampung: 50 },
            "Teknik Elektro": { pg: 580, daya_tampung: 50 },
            "Teknik Sipil": { pg: 565, daya_tampung: 60 },
            "Teknik Informatika": { pg: 595, daya_tampung: 40 },
            "Akuntansi": { pg: 585, daya_tampung: 50 },
            "Manajemen": { pg: 580, daya_tampung: 60 },
            "Pendidikan Bahasa Inggris": { pg: 570, daya_tampung: 60 }
        }
    },
    "Universitas Negeri Gorontalo": {
        lokasi: "Gorontalo",
        jurusan: {
            "Kedokteran": { pg: 640, daya_tampung: 50 },
            "Ilmu Keperawatan": { pg: 530, daya_tampung: 40 },
            "Teknik Sipil": { pg: 555, daya_tampung: 50 },
            "Teknik Informatika": { pg: 580, daya_tampung: 40 },
            "Akuntansi": { pg: 570, daya_tampung: 40 },
            "Manajemen": { pg: 565, daya_tampung: 60 },
            "Ilmu Hukum": { pg: 560, daya_tampung: 60 }
        }
    },
    "Institut Pertanian Bogor": {
        lokasi: "Bogor, Jawa Barat",
        jurusan: {
            "Kedokteran Hewan": { pg: 670, daya_tampung: 100 },
            "Ilmu Gizi": { pg: 640, daya_tampung: 80 },
            "Teknologi Pangan": { pg: 650, daya_tampung: 100 },
            "Agribisnis": { pg: 620, daya_tampung: 150 },
            "Agroteknologi": { pg: 605, daya_tampung: 200 },
            "Ilmu Komputer": { pg: 665, daya_tampung: 100 },
            "Statistika": { pg: 645, daya_tampung: 80 },
            "Matematika": { pg: 615, daya_tampung: 60 },
            "Fisika": { pg: 595, daya_tampung: 60 },
            "Kimia": { pg: 605, daya_tampung: 60 },
            "Biologi": { pg: 610, daya_tampung: 80 },
            "Teknik Sipil dan Lingkungan": { pg: 640, daya_tampung: 80 },
            "Teknik Mesin dan Biosistem": { pg: 625, daya_tampung: 80 },
            "Manajemen": { pg: 660, daya_tampung: 100 },
            "Ekonomi": { pg: 645, daya_tampung: 80 },
            "Komunikasi": { pg: 655, daya_tampung: 60 },
            "Kehutanan": { pg: 590, daya_tampung: 120 },
            "Perikanan": { pg: 585, daya_tampung: 120 },
            "Ilmu Kelautan": { pg: 595, daya_tampung: 80 }
        }
    },
    "Politeknik Negeri Jakarta": {
        lokasi: "Depok, Jawa Barat",
        jurusan: {
            "Teknik Elektro": { pg: 610, daya_tampung: 80 },
            "Teknik Mesin": { pg: 600, daya_tampung: 100 },
            "Teknik Sipil": { pg: 595, daya_tampung: 100 },
            "Teknik Informatika": { pg: 625, daya_tampung: 80 },
            "Akuntansi": { pg: 615, daya_tampung: 80 },
            "Administrasi Bisnis": { pg: 605, daya_tampung: 100 }
        }
    },
    "Politeknik Negeri Bandung": {
        lokasi: "Bandung, Jawa Barat",
        jurusan: {
            "Teknik Elektro": { pg: 620, daya_tampung: 100 },
            "Teknik Mesin": { pg: 610, daya_tampung: 120 },
            "Teknik Sipil": { pg: 605, daya_tampung: 120 },
            "Teknik Informatika": { pg: 635, daya_tampung: 100 },
            "Teknik Kimia": { pg: 600, daya_tampung: 80 },
            "Akuntansi": { pg: 620, daya_tampung: 100 },
            "Administrasi Bisnis": { pg: 610, daya_tampung: 100 }
        }
    }
};

// Subtest names for display
const SUBTEST_NAMES = {
    pu: "Penalaran Umum",
    ppu: "Pengetahuan & Pemahaman Umum",
    pbm: "Pemahaman Bacaan & Menulis",
    pk: "Pengetahuan Kuantitatif",
    lbi: "Literasi Bahasa Indonesia",
    lbe: "Literasi Bahasa Inggris",
    pm: "Penalaran Matematika"
};

// Short names for mobile
const SUBTEST_SHORT = {
    pu: "PU",
    ppu: "PPU",
    pbm: "PBM",
    pk: "PK",
    lbi: "LBI",
    lbe: "LBE",
    pm: "PM"
};
