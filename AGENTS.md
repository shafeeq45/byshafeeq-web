# AGENTS.md — Panduan Teknis & Arsitektur `byshafeeq.me`

Dokumen ini menjelaskan standar teknis, struktur proyek, serta alasan pemilihan teknologi untuk halaman profil dan etalase **byshafeeq.me**.

## 1. Stack Teknologi
- **HTML5 Semantik**
- **Tailwind CSS (via CDN)**
- **Vanilla JavaScript (ES6+ & ES Modules)**
- **Firebase Web Modular SDK v11 (via CDN `gstatic.com`)** — Authentication (Google Sign-In) & Cloud Firestore
- **GitHub Pages + Custom Domain (`CNAME`)**

## 2. Alasan Teknis Pemilihan Stack

### a. HTML5 Semantik
- **Ringan & Cepat**: Tidak memerlukan proses *build* atau *bundling*, sehingga waktu muat (*First Contentful Paint*) sangat cepat.
- **SEO & Aksesibilitas**: Penggunaan tag semantik (`<header>`, `<main>`, `<section>`, `<footer>`, `<article>`) memudahkan mesin pencari dan *screen reader* memahami struktur konten.

### b. Tailwind CSS CDN
- **Efisiensi Pengembangan**: Styling langsung di markup menggunakan *utility classes* tanpa perlu mengelola file CSS terpisah yang kompleks.
- **Desain Modern Minimalis**: Mendukung *spacing*, tipografi, warna netral (*slate/zinc*), dan efek halus (*transition*, *backdrop-blur*) secara konsisten.
- **Responsif di HP & Laptop**: *Breakpoint* bawaan (`sm:`, `md:`, `lg:`) memastikan tampilan rapi di layar ponsel maupun desktop.
- **Zero Build Step**: Cocok untuk situs statis di GitHub Pages karena cukup satu file `index.html` tanpa konfigurasi `node_modules` atau bundler.

### c. Vanilla JavaScript
- **Tanpa Overhead Framework**: Untuk halaman profil dan etalase statis, framework seperti React atau Vue akan menambah ukuran *bundle* yang tidak diperlukan.
- **Interaktivitas Ringan**: Cukup untuk fitur esensial seperti *smooth scroll* navigasi, *mobile menu toggle*, dan umpan balik interaksi yang cepat.

### d. Desain Modern Minimalis
- **Fokus pada Konten**: Latar belakang bersih, kontras teks yang nyaman dibaca, dan hierarki visual yang jelas menonjolkan profil, proyek, serta layanan tanpa distraksi.
- **Mudah Dikembangkan**: Struktur kartu (*card*) dan slot *placeholder* dirancang modular sehingga mudah ditambah atau diubah di kemudian hari.

## 3. Struktur File
- `index.html` — Halaman utama publik profil & etalase (`Hero/Profil`, `Etalase Proyek`, `Produk & Layanan`, `Kontak & Footer`) dengan tema Dark/Light mode modern. Membaca data live dari Firestore `site/store` dengan fallback otomatis ke `data.js`.
- `admin.html` — Halaman admin mandiri (tanpa tautan dari halaman publik) untuk mengelola profil, Status Kantor AI, proyek, produk/layanan, dan tautan kontak langsung dari browser menggunakan Google Auth (dibatasi ke `ADMIN_EMAIL`) dan Firestore.
- `firebase-config.js` — Inisialisasi Firebase Modular SDK v11 (App, Auth, Firestore), konstanta `ADMIN_EMAIL`, serta referensi dokumen tunggal `site/store`.
- `data.js` — Data statis awal sekaligus fallback otomatis jika Firestore kosong atau koneksi gagal, serta sumber fitur impor 1 klik di `admin.html`.
- `CNAME` — Konfigurasi *custom domain* GitHub Pages (`byshafeeq.me`).
- `AGENTS.md` — Dokumentasi teknis dan panduan pengembangan.

## 4. Arsitektur Data Firestore
- **Dokumen Tunggal**: `site/store` menyimpan objek dengan struktur identik dengan `window.SITE_DATA` pada `data.js` (`profile`, `aiOfficeStatus`, `projects`, `products`, `socials`).
- **Akses Publik vs Admin**: Halaman publik (`index.html`) hanya melakukan operasi baca (`getDoc`), sedangkan operasi tulis (`setDoc`) hanya dilakukan melalui `admin.html` setelah verifikasi email admin.
