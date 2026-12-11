# Rancangan Editor Data Ramah Pengguna (*No-Code Data Editor*)

Dokumen ini merancang modul **Editor Data** untuk `src/data/uslub_diperluas.json` agar pengguna tanpa latar belakang pemrograman dapat menambah, mengubah, memverifikasi, dan mencadangkan data kamus dengan mudah melalui antarmuka visual.

---

## 1. Prinsip Desain untuk Pengguna Non-Koding

1. **Bebas Kode & Bebas ID Teknis**: Pengguna tidak pernah melihat JSON mentah, kurung kurawal, atau ID seperti `u0001` / `ajakan_larangan_saran`. Semua pilihan tampil dalam bentuk **label bahasa Indonesia**, *dropdown*, *chip* multi-pilih, dan *toggle*.
2. **Otomatisasi Field Turunan**:
   - Saat menambah uslub baru, `id` dibuat otomatis (`u1003`, dst.) dan `huruf` awal diambil otomatis dari huruf pertama judul.
   - `memiliki_celah` otomatis terdeteksi jika judul mengandung `...`.
3. **Aman dari Salah Ketik (*Safety First*)**:
   - Validasi form langsung (judul wajib diisi, nomor halaman harus angka positif).
   - Dialog konfirmasi sebelum menghapus entri.
   - Tombol **"Batalkan Perubahan"** dan **"Kembalikan ke Data Bawaan"** selalu tersedia.
4. **Langsung Aktif di Aplikasi**: Setiap perubahan tersimpan otomatis di browser (`localStorage` / `IndexedDB`) dan **langsung dipakai** oleh Generator Latihan, Kartu Ulang, dan Katalog tanpa perlu *rebuild* kode.

---

## 2. Alur Penyimpanan & Ekspor-Impor Data

```text
[Data Bawaan: src/data/uslub_diperluas.json]
                     │
                     ▼ (Dimuat saat pertama kali)
          [DataContext / State Aktif] ◄─── Edit via UI Editor Data
                     │
         ┌───────────┴───────────┐
         ▼                       ▼
[Simpan Otomatis di Browser]  [Unduh File .json]
 (Langsung aktif di aplikasi)  (Untuk backup / ganti file sumber)
```

- **Badge Status Data**: Di bagian atas Editor Data ditampilkan status jelas:
  - *"Menggunakan Data Bawaan (1.002 uslub)"* atau *"Data Kustom Aktif (jumlah perubahan)"*.
- **Ekspor & Impor Satu Klik**:
  - **Unduh `uslub_diperluas.json`**: Menghasilkan file JSON yang strukturnya 100% valid dan siap menggantikan file bawaan atau dibagikan ke pengguna lain.
  - **Muat File `.json`**: Mengunggah file JSON kustom dari komputer/HP dengan pengecekan format otomatis sebelum diterapkan.

---

## 3. Struktur Antarmuka Editor Data (4 Sub-Tab)

Editor Data dapat diakses melalui menu **"Editor Data"** di Sidebar/Setelan (dengan opsi kunci/aktifkan di Setelan agar tidak tersentuh tak sengaja saat sedang fokus belajar).

### Sub-Tab 1: Entri Uslub (`uslub`) — *Paling Sering Dipakai*
- **Toolbar Pencarian & Filter Cepat**:
  - Cari judul, filter huruf A–Z, filter *"Belum diverifikasi di buku"*, dan filter *"Entri baru/diubah"*.
  - Tombol utama **"+ Tambah Uslub Baru"** berwarna *Mustard Gold*.
- **Mode Edit Cepat (*Quick-Edit*) di Daftar**:
  - Pengguna bisa langsung mengubah **Nomor Halaman** dan mencentang **Sudah Dicek di Buku (`diverifikasi`)** di baris daftar tanpa perlu membuka formulir penuh.
- **Formulir Tambah / Edit Uslub (Modal / Drawer)**:
  - **Judul Uslub** (teks) & **Nomor Halaman** (angka).
  - **Fungsi Utama** (dropdown 20 fungsi) & **Fungsi Tambahan** (pilih maks. 2 chip).
  - **Topik yang Cocok** (pilih 1–4 chip topik).
  - **Tingkat Keformalan / Register** (3 tombol pilihan: *Santai*, *Netral*, *Formal*).
  - **Tingkat Kesulitan / Kompleksitas** (3 tombol pilihan: *Rendah*, *Sedang*, *Tinggi*).
  - **Keluarga Kata** (teks opsional, mis. *"Apa Pun"*) & **Kelompok Sepadan** (pilih dari daftar kelompok yang ada).

### Sub-Tab 2: Situasi, Kejutan & Ketentuan (`situasi`, `twist`, `batasan`)
- **Kartu Situasi Percakapan**:
  - Daftar situasi yang dapat dicari/difilter per topik.
  - Formulir sederhana: *Topik*, *Judul Situasi*, *Tempat*, *Peran A*, *Peran B*, dan *Tujuan Percakapan*.
- **Daftar Kejutan (*Twist*) & Ketentuan (*Batasan*)**:
  - Tampilan daftar ringkas dengan input tambah cepat di atas (*"Ketik kejutan baru lalu tekan Tambah"*) dan tombol edit/hapus di tiap baris.

### Sub-Tab 3: Kelompok Uslub Berdekatan (`kelompok`)
- Digunakan oleh mode latihan **Bedakan Uslub**.
- Pengguna mengedit **Nama Kelompok** (mis. *"Konsesi (meskipun, walaupun, dst.)"*) lalu memilih anggota uslubnya menggunakan **kotak pencarian judul visual** (menampilkan badge judul + halaman, bukan ID `u0501`).

### Sub-Tab 4: Topik, Fungsi & Genre (`topik_katalog`, `fungsi_katalog`, `genre_tulisan`)
- Untuk menyempurnakan materi pendamping:
  - **Fungsi**: Edit *Deskripsi*, *Contoh Kalimat Indonesia*, *Fokus Baca*, dan *Ide Pemakaian*.
  - **Topik**: Edit *Deskripsi*, *Contoh Situasi*, dan daftar *Kosakata yang Disiapkan* (berupa *tag input* yang bisa ditambah/hapus dengan klik).
  - **Genre Tulisan**: Edit nama genre dan target jumlah kata untuk tingkat *Pemula*, *Menengah*, dan *Lanjut*.

---

## 4. Desain Responsif (Mobile & Desktop)

- **Desktop**: Daftar item di sisi kiri/atas, formulir edit tampil sebagai *Side Panel / Modal* lebar yang nyaman dibaca bersamaan dengan buku fisik.
- **Mobile**: Daftar berbentuk kartu ringkas dengan tombol aksi besar (*Quick Edit Halaman*, *Edit Detail*, *Hapus*). Formulir edit terbuka sebagai *Full-screen Sheet* agar papan ketik HP tidak menutupi kolom input.

---

## 5. Rencana Implementasi Teknis

| Langkah | Pekerjaan | File Terkait |
| :--- | :--- | :--- |
| **1. DataContext** | Mengubah konsumsi data statis menjadi dinamis via React Context (`DataProvider`) yang menggabungkan `uslub_diperluas.json` + data kustom `localStorage`. | `src/context/DataContext.jsx`, `src/utils/dataset.js` |
| **2. Integrasi Komponen** | Memperbarui komponen (`GeneratorForm`, `FlashcardView`, `CatalogView`, `ProgressView`, dll.) agar membaca data dari `useData()`. | `src/App.jsx`, `src/components/...` |
| **3. Modul Editor Data** | Membangun komponen `DataEditorView` beserta 4 sub-tab (`UslubEditor`, `ScenarioEditor`, `GroupEditor`, `CatalogMetaEditor`) + ekspor/impor `.json`. | `src/components/editor/...` |
| **4. Verifikasi** | Menguji tambah/edit/hapus uslub, cek sinkronisasi langsung ke Generator & Katalog, serta `npm.cmd run build`. | — |
