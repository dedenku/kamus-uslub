# Rencana Pengembangan Aplikasi: **Latihan Uslub — Pendamping Kamus Uslub Arab Populer**

Dokumen ini merangkum rencana arsitektur, sistem desain visual, pengalaman pengguna (UI/UX) responsif, serta tahapan pengembangan untuk mengubah prototipe single-file HTML (`Latihan Uslub — Pendamping Kamus Uslub Arab Populer.html`) menjadi aplikasi web modern berbasis **React (JavaScript)** dan **Tailwind CSS** dengan memanfaatkan dataset `uslub_diperluas.json` dan identitas visual dari sampul buku `book-cover.avif`.

---

## 1. Visi & Prinsip Utama Produk

1. **Pendamping Buku Fisik (Tanpa AI & Tanpa Padanan Arab)**
   - Tetap mempertahankan prinsip inti dari buku *Kamus Uslub Arab Populer* (karya **Dr. Nasaruddin Idris Jauhar**): aplikasi tidak menampilkan terjemahan/padanan bahasa Arabnya. Pengguna diarahkan untuk membuka buku fisik melalui **judul uslub** dan **nomor halaman**, sehingga memori aktif (*active recall*) tetap terjaga.
2. **100% Client-Side & Offline-Ready**
   - Seluruh generator latihan, sistem pengulangan berjarak (*Spaced Repetition System / SRS*), pencarian katalog, dan penyimpanan progres berjalan sepenuhnya di browser (`localStorage`), cepat, dan siap dikembangkan menjadi PWA agar dapat diakses tanpa internet.
3. **Pengalaman Belajar yang Terarah & Menyenangkan**
   - Mengolah seluruh kekayaan data `uslub_diperluas.json`: **1.002 entri uslub**, **20 fungsi bahasa**, **12 topik**, **72 skenario situasi**, **14 kejutan (*twist*)**, **12 batasan/ketentuan**, **7 genre tulisan**, dan **50 kelompok uslub sepadan/mudah tertukar**.

---

## 2. Identitas Visual & Sistem Desain (Berbasis `book-cover.avif`)

Desain antarmuka mengadopsi nuansa hangat, akademis-modern, dan ramah dari sampul buku *Kamus Uslub Arab Populer*:

### A. Palet Warna (*Color Tokens*)
| Peran Warna | Mode Terang (*Kertas & Emas Buku*) | Mode Gelap (*Malam Biru Navy*) | Referensi Sampul |
| :--- | :--- | :--- | :--- |
| **Latar Utama (`bg-base`)** | `#FAF5E8` (Warm Paper Cream) | `#0B1D36` (Deep Midnight Navy) | Kertas halaman buku & langit malam sampul |
| **Permukaan Kartu (`bg-surface`)** | `#FFFFFF` dengan border `#E8DEC8` | `#122B4D` dengan border `#1F4172` | Halaman buku yang bersih |
| **Primer / Header (`brand-navy`)** | `#133C73` (Royal Academic Navy) | `#1B4D8E` (Brightened Navy) | Latar utama biru tua sampul |
| **Aksen Utama (`brand-gold`)** | `#E4A830` (Mustard Gold / Ochre) | `#F0B941` (Warm Gold) | Awan pikiran besar & beanbag di sampul |
| **Aksen Sekunder (`accent-terra`)** | `#B85A3A` (Terracotta) | `#D97757` (Soft Terracotta) | Tumpukan buku cokelat-merah |
| **Status Sukses (`accent-sage`)** | `#3D7A5A` (Scholarly Sage Green) | `#5EC28E` (Mint Sage) | Tumpukan buku hijau & indikator lancar |
| **Teks Utama (`ink-primary`)** | `#112542` (Deep Navy Ink) | `#F4EFE6` (Warm Ivory) | Teks judul di atas awan emas |
| **Teks Sekunder (`ink-muted`)** | `#5B6B82` (Slate Navy) | `#9EB2CC` (Soft Blue-Gray) | Subjudul & metadata |

### B. Elemen Grafis & Tipografi Khas Sampul
- **Motif Latar Navy & Kaligrafi Halus**: Pada *Hero Header* atau latar belakang kartu khusus, digunakan warna `#133C73` dengan watermark kata-kata Arab dekoratif transparan (seperti `كلامك`, `هناك`, `تسأل`, `هذا ما`, `شيء`, `تريد`) yang melayang lembut, persis seperti ilustrasi sampul.
- **Aksen Awan Pikiran (*Thought-Cloud*) & Badge**: Tag uslub dan tombol CTA utama menggunakan sudut membulat organik (`rounded-2xl` / `rounded-full`) dengan perpaduan emas mustard (`#E4A830`) dan biru navy (`#133C73`).
- **Tipografi**:
  - **Heading / Display**: `Plus Jakarta Sans` atau `Fredoka` / `Nunito` (tebal, membulat, ramah namun tetap terbaca jelas seperti judul sampul).
  - **Body / UI**: `Plus Jakarta Sans` atau `Inter` untuk keterbacaan tinggi pada instruksi latihan dan katalog.
  - **Ornamen Arab**: `Amiri` atau `Noto Naskh Arabic` khusus untuk elemen dekoratif latar belakang.

---

## 3. Arsitektur Stack Teknologi & Library

- **Framework**: **React 18+** (JavaScript / JSX) dengan **Vite** sebagai build tool.
- **Styling**: **Tailwind CSS** dengan konfigurasi tema kustom (warna, font, animasi) dan dukungan `darkMode: 'class'`.
- **Ikonografi**: `lucide-react` — ringan, konsisten, dan mendukung aksesibilitas.
- **Animasi & Transisi**: `framer-motion` — untuk animasi *3D flip card* pada fitur Kartu Ulang (SRS), transisi tab yang halus, dan mikro-interaksi tombol/checklist.
- **Utilitas Kelas CSS**: `clsx` & `tailwind-merge` untuk komposisi kelas Tailwind yang bersih.
- **Offline / PWA (Tahap Akhir)**: `vite-plugin-pwa` agar aplikasi dapat diinstal di HP/Desktop dan digunakan sepenuhnya tanpa koneksi internet.

---

## 4. Rancangan UI/UX Responsif (*Mobile-First*)

Karena pengguna sering memakai aplikasi ini **sambil memegang buku fisik di satu tangan**, ergonomi layar kecil menjadi prioritas:

1. **Mobile (`< 768px`)**:
   - **Bottom Navigation Bar** tetap di bawah layar (5 menu utama: *Latihan*, *Kartu*, *Katalog*, *Progres*, *Lainnya/Riwayat & Setelan*) agar mudah dijangkau ibu jari.
   - Header ringkas di atas dengan indikator *streak* atau tombol ganti tema cepat.
   - Kartu latihan disusun vertikal dengan area sentuh tombol minimal `44x44px` dan padding aman (*safe-area-inset*).
2. **Tablet (`768px – 1023px`) & Desktop (`>= 1024px`)**:
   - **Persistent Left Sidebar** bernuansa Royal Navy (`#133C73`) dengan logo/ilustrasi mini sampul buku, navigasi utama, dan ringkasan progres singkat (jumlah uslub dikuasai & jatuh tempo hari ini).
   - **Layout 2 Kolom pada Generator Latihan**: Kolom kiri untuk panel konfigurasi/filter latihan; kolom kanan langsung menampilkan kartu hasil latihan secara *live* tanpa perlu scroll jauh.
   - **Layout Grid Adaptif pada Katalog**: 1 kolom di mobile, 2 kolom di tablet, dan 2–3 kolom di desktop.

---

## 5. Peta Fitur & Peningkatan Fungsional

### 1. Beranda & Generator Latihan (4 Mode + Peningkatan)
- **Ringkasan Cepat di Atas**: Menampilkan jumlah kartu yang *jatuh tempo hari ini* dan tombol pintas "Latihan Cepat".
- **4 Mode Latihan Inti**:
  1. **Percakapan (`dialog`)**: Kartu situasi (tempat, peran A & B, tujuan), *kejutan/twist*, daftar uslub dengan *checklist* pemahaman & *fokus baca*, serta **Timeline Giliran Percakapan** visual (A vs B).
  2. **Tugas Menulis (`tulis`)**: Genre tulisan + target jumlah kata sesuai tingkat, urutan uslub yang disarankan, ketentuan, serta **Area Draf Opsional** (dengan penghitung kata *live* untuk membantu pengguna berlatih langsung jika mau).
  3. **Tantangan Mikro (`mikro`)**: Tampilan kartu *step-by-step* per uslub lengkap dengan nomor halaman buku, ide pemakaian, situasi mini, dan tantangan variasi kalimat.
  4. **Bedakan Uslub (`bedakan`)**: Kartu perbandingan berdampingan (*side-by-side*) untuk uslub dalam satu `kelompok` yang maknanya berdekatan/mudah tertukar.
- **Timer Latihan Terintegrasi**: Timer hitung mundur (3, 5, 10, 15, 20 menit) dengan *progress ring* visual dan notifikasi lembut saat waktu habis.
- **Penilaian Diri (SRS) & Aksi**: Tombol nilai (*Belum paham*, *Mulai bisa*, *Lancar*), salin teks latihan ke clipboard, dan tombol **Cetak / Mode Fokus** yang rapi.

### 2. Kartu Ulang / Flashcard SRS (`kartu`)
- **3D Flip Card Interaktif**:
  - *Sisi Depan*: Judul uslub, badge huruf/kompleksitas, dan ajakan mengingat makna serta membuat 1 kalimat Arab.
  - *Sisi Belakang*: Nomor halaman buku (tebal & menonjol), kategori fungsi & *fokus baca*, serta daftar **Uslub Mudah Tertukar** (`kelompok`) dan **Keluarga Kata** (`keluarga`).
- **Filter Sesi Kartu**: Pengguna bisa memilih sesi *Campuran Jatuh Tempo*, *Khusus Jatuh Tempo*, *Uslub Baru Saja*, atau *Per Huruf/Fungsi tertentu*.
- **Pintasan Keyboard (Desktop)**: `Space` untuk membalik kartu, `1` / `2` / `3` untuk menilai penguasaan.

### 3. Katalog Pintar 1.002 Uslub (`kat`)
- **Pencarian & Filter Multi-Dimensi**: Cari judul (dengan *debounce* agar mulus), filter berdasarkan *Fungsi* (20), *Topik* (12), *Register* (Santai/Netral/Formal), *Kompleksitas* (Rendah/Sedang/Tinggi), *Status SRS* (6 kotak), dan *Index Huruf A–Z*.
- **Koreksi Nomor Halaman & Verifikasi Buku**: Karena catatan dataset menyebutkan nomor halaman bisa meleset ±1 halaman dan `diverifikasi: false`, pengguna dapat menandai uslub sebagai **"Sudah Dicek di Buku"** dan menyimpan koreksi nomor halaman lokal jika berbeda.
- **Catatan Pribadi & Aksi Cepat**: Kolom catatan pribadi per uslub (tersimpan otomatis) dan tombol **"Latih Uslub Ini"** yang langsung mengarahkan ke Generator Latihan.

### 4. Progres & Analitik Belajar (`prog`)
- **Statistik Utama**: Total uslub pernah dilatih dari 1.002, jumlah jatuh tempo hari ini, jumlah hampir lancar/lancar, serta *Daily Streak* (hari berturut-turut berlatih).
- **Distribusi 6 Kotak SRS**: Visualisasi batang bertumpuk (*stacked bar*) dari *Belum dipelajari* hingga *Lancar*.
- **Peta Penguasaan**: Progress bar per **20 Fungsi Uslub** dan grid interaktif **Huruf A–Z** (klik huruf untuk langsung melihat uslub di katalog).

### 5. Riwayat & Setelan (`riw` & `set`)
- **Riwayat Latihan**: Daftar sesi yang pernah dibuat (maks. 30–50 terakhir) dengan tombol *Buka Lagi* atau *Hapus*.
- **Setelan & Cadangan Data**:
  - Pilihan Tema (*Ikuti Perangkat*, *Terang — Kertas & Emas*, *Gelap — Malam Navy*).
  - **Ekspor & Impor File `.json`** (unduh/unggah file langsung, selain opsi salin-tempel teks JSON).
  - **Migrasi Otomatis**: Saat pertama kali dibuka, aplikasi otomatis membaca kunci `localStorage` dari versi HTML lama (`uslub_P2`, `uslub_O2`, `uslub_T2`) jika ada, agar progres pengguna sebelumnya tidak hilang.

---

## 6. Struktur Direktori Proyek yang Direncanakan

```text
kamus-uslub/
├── public/
│   ├── book-cover.avif          # Aset sampul buku untuk referensi/halaman tentang
│   └── icons/                   # Ikon PWA
├── src/
│   ├── assets/                  # Pola SVG awan pikiran & kaligrafi dekoratif
│   ├── data/
│   │   └── uslub.json           # Data dari uslub_diperluas.json (dioptimalkan saat import)
│   ├── hooks/
│   │   ├── useLocalStorage.js   # Hook penyimpanan + migrasi data dari versi HTML lama
│   │   └── useTheme.js          # Manajemen tema terang/gelap/auto
│   ├── utils/
│   │   ├── generator.js         # Mesin RNG deterministik (seed), seleksi uslub, generator 4 mode
│   │   ├── srs.js               # Logika Spaced Repetition (DAYS=[0,1,2,4,8,16], rating, due date)
│   │   └── exportText.js        # Pemformat teks latihan untuk clipboard/cetak
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppShell.jsx     # Sidebar (Desktop) + BottomNav (Mobile) + Header Navy/Gold
│   │   │   └── CoverHero.jsx    # Banner bertema sampul buku dengan motif awan emas & Arab
│   │   ├── ui/
│   │   │   ├── UslubTag.jsx     # Badge judul uslub + nomor halaman (plus koreksi lokal)
│   │   │   ├── Timer.jsx        # Timer hitung mundur interaktif
│   │   │   └── RateBar.jsx      # Bar penilaian SRS 3 tingkat
│   │   ├── generator/
│   │   │   ├── GeneratorForm.jsx
│   │   │   ├── ResultView.jsx
│   │   │   ├── ModeDialog.jsx
│   │   │   ├── ModeTulis.jsx
│   │   │   ├── ModeMikro.jsx
│   │   │   └── ModeBedakan.jsx
│   │   ├── flashcard/
│   │   │   └── FlashcardView.jsx
│   │   ├── catalog/
│   │   │   └── CatalogView.jsx
│   │   ├── progress/
│   │   │   └── ProgressView.jsx
│   │   ├── history/
│   │   │   └── HistoryView.jsx
│   │   └── settings/
│   │       └── SettingsView.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                # Tailwind directives + CSS variables tema sampul buku
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## 7. Tahapan Implementasi (*Roadmap*)

| Fase | Fokus Pekerjaan | Target Output |
| :--- | :--- | :--- |
| **Fase 1** | **Inisialisasi Proyek & Fondasi Desain** | Setup Vite + React + Tailwind CSS, konfigurasi palet warna & font dari `book-cover.avif`, integrasi `uslub_diperluas.json`, serta utilitas `generator.js`, `srs.js`, dan migrasi `localStorage`. |
| **Fase 2** | **Kerangka Layout Responsif** | Pembuatan `AppShell` (Sidebar desktop, Bottom Navigation mobile), `CoverHero` bergaya sampul buku, dan sistem pergantian tema Terang/Gelap. |
| **Fase 3** | **Modul Generator Latihan (4 Mode)** | Implementasi `GeneratorForm` dengan filter lengkap dan `ResultView` untuk mode *Percakapan*, *Tugas Menulis* (+ area draf), *Tantangan Mikro*, dan *Bedakan Uslub*, lengkap dengan `Timer` & `RateBar`. |
| **Fase 4** | **Kartu Ulang (SRS) & Katalog Pintar** | Implementasi *3D Flip Card* dengan keyboard shortcut & filter sesi, serta Katalog 1.002 uslub dengan pencarian cepat, filter multi-dimensi, verifikasi buku/koreksi halaman, dan catatan pribadi. |
| **Fase 5** | **Progres, Riwayat, Setelan & Polish** | Visualisasi analitik belajar, riwayat sesi, ekspor/impor file `.json`, uji responsivitas di berbagai ukuran layar, dan build produksi (`npm run build`). |

---

*Catatan: Setelah rencana ini disetujui, implementasi akan dimulai dari **Fase 1** secara bertahap dan terstruktur.*
