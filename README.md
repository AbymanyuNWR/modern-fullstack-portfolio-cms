# 🚀 Next.js 15 & Laravel 11 Full-Stack Portfolio CMS

[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-38bdf8?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com)
[![Laravel](https://img.shields.io/badge/Laravel-11-FF2D20?style=for-the-badge&logo=laravel)](https://laravel.com)
[![Filament](https://img.shields.io/badge/Filament-v3-EBB30A?style=for-the-badge&logo=laravel)](https://filamentphp.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)

Proyek ini adalah sistem portofolio full-stack modern, berkinerja tinggi, dan ultra-premium yang dirancang khusus untuk personal branding, pembuktian keahlian teknis (Proof of Work), dan manajemen prospek (leads/messages) secara real-time. 

Sistem ini memisahkan **Frontend (Next.js 15)** yang interaktif dan dinamis dari **Backend (Laravel 11 & Filament v3)** yang kokoh untuk bertindak sebagai Content Management System (CMS) mandiri berbasis API RESTful.

---

## 🎯 Detail Repository (SEO-Friendly)

* **Rekomendasi Nama Repository:** `nextjs-laravel-portfolio-cms` atau `abymanyunwr-portfolio-cms`
* **Deskripsi Singkat (About):**
  > "🚀 Ultra-Premium Full-Stack Portfolio & CMS built with Next.js 15, Tailwind CSS v4, Framer Motion, Laravel 11, and Filament PHP v3 Admin Panel. Feature-rich, highly optimized, and elegant."

---

## 🔄 Alur Kerja Aplikasi (Application Architecture & Flow)

Berikut adalah visualisasi bagaimana frontend, backend CMS, dan database berinteraksi:

```mermaid
graph TD
    %% Styling
    classDef frontend fill:#007acc,stroke:#00599c,stroke-width:2px,color:#fff;
    classDef backend fill:#ef4444,stroke:#b91c1c,stroke-width:2px,color:#fff;
    classDef database fill:#10b981,stroke:#047857,stroke-width:2px,color:#fff;
    classDef user fill:#8b5cf6,stroke:#6d28d9,stroke-width:2px,color:#fff;

    %% Nodes
    Visitor[Public Visitor]:::user -->|Akses Website| FE(Next.js Frontend):::frontend
    Admin[Admin / Abymanyu]:::user -->|Kelola Konten & CV| Panel(Filament Admin Panel):::backend
    
    %% Backend Operations
    Panel -->|CRUD Operations| DB[(MySQL Database)]:::database
    Panel -->|Upload CV Baru| Storage[Laravel Local Storage]:::backend

    %% API Data Flow
    DB -->|Fetch Portfolio Data| API[Laravel REST API Endpoints]:::backend
    API -->|JSON Response| FE
    Storage -->|Direct CV Download| FE

    %% Lead Form Flow
    FE -->|Kirim Formulir Kontak| ContactAPI[API POST /api/messages]:::backend
    ContactAPI -->|Simpan & Validasi| DB
    DB -->|Real-time Inquiries Widget| Panel
```

### 🏃‍♂️ Penjelasan Alur Sistem:
1. **CMS Input (Backend)**: Admin masuk ke panel admin `/admin` untuk memperbarui data biodata, deskripsi landing page, riwayat pekerjaan, portofolio proyek, keahlian teknis (Skills), sertifikat, dan file CV.
2. **Penyajian Data Dinamis (Frontend)**: Next.js mengambil data terbaru dari endpoint API Laravel secara dinamis untuk di-render langsung di sisi klien dengan rendering berkinerja tinggi.
3. **Perekaman Prospek (Leads/Contact Flow)**: Ketika pengunjung mengirimkan pesan melalui form kontak, request dikirim ke API Laravel, divalidasi, dan disimpan ke database MySQL. Admin dapat langsung membaca pesan tersebut melalui widget dashboard admin.

---

## ✨ Fitur Unggulan

### 🎨 Frontend (Next.js 15)
* **Premium Micro-Animations**: Transisi animasi premium menggunakan **Framer Motion** untuk efek interaktif tingkat tinggi.
* **Modern CSS System**: Dibangun menggunakan **Tailwind CSS v4.0** yang menawarkan compiler super cepat dan arsitektur styling CSS modern.
* **Case Study Portfolios**: Menampilkan proyek dengan studi kasus mendalam untuk menunjukkan *Proof of Work* berkualitas tinggi.
* **Dynamic Content Hydration**: Komponen yang terintegrasi secara dinamis dengan API RESTful Laravel.
* **Live Inquiries Form**: Form kontak interaktif dengan validasi instan.

### 🛡️ Backend & CMS (Laravel 11 & Filament v3)
* **Filament Dashboard**: Panel admin elegan dengan widget analisis pesan masuk real-time.
* **CV/Resume Versioning**: Sistem unggah CV/Resume yang terorganisir dengan versioning agar publik selalu mengunduh CV terbaru.
* **Project-Experience Linking**: Kemampuan relasional yang kuat untuk menautkan riwayat pekerjaan dengan portofolio proyek yang dikerjakan.
* **Granular Profile Management**: Manajemen data personal lengkap (Biodata, Pendidikan, Prestasi, Sertifikat, dan Skills) melalui antarmuka visual yang intuitif.
* **Secure API Guard**: Endpoint API yang dioptimalkan untuk performa query database yang cepat.

---

## 📁 Struktur Direktori

```bash
├── backend/                  # Laravel 11 Backend & CMS
│   ├── app/
│   │   ├── Filament/         # Filament Resources & Widgets (Skill, Project, Message, dll.)
│   │   └── Models/           # Database Models (Project, Experience, Profile, CV, dll.)
│   ├── database/             # Database Migrations & Seeders
│   └── routes/api.php        # RESTful API Endpoints untuk Frontend
│
└── frontend/                 # Next.js 15 Frontend
    ├── src/
    │   ├── app/              # Next.js App Router Pages (Home, Projects, Contact, dll.)
    │   ├── components/       # Reusable UI Components
    │   └── styles/           # Tailwind CSS v4 Stylesheets
```

---

## 🛠️ Instalasi & Menjalankan Lokal

### 1. Prasyarat (Prerequisites)
Pastikan Anda sudah menginstal:
* PHP >= 8.2 & Composer
* Node.js >= 18 & npm
* MySQL / MariaDB

### 2. Setup Backend (Laravel & Filament)
1. Masuk ke folder backend:
   ```bash
   cd backend
   ```
2. Instal dependensi PHP:
   ```bash
   composer install
   ```
3. Salin file `.env` dan konfigurasikan database Anda:
   ```bash
   cp .env.example .env
   ```
4. Generate application key:
   ```bash
   php artisan key:generate
   ```
5. Jalankan migrasi database beserta data dummy/seeders:
   ```bash
   php artisan migrate --seed
   ```
6. Hubungkan link storage untuk file CV & Gambar:
   ```bash
   php artisan storage:link
   ```
7. Jalankan local server backend:
   ```bash
   php artisan serve
   ```
   Admin panel dapat diakses di: `http://localhost:8000/admin`

### 3. Setup Frontend (Next.js 15)
1. Masuk ke folder frontend:
   ```bash
   cd ../frontend
   ```
2. Instal dependensi Node:
   ```bash
   npm install
   ```
3. Salin file `.env` dan sesuaikan URL API Laravel (`NEXT_PUBLIC_API_URL=http://localhost:8000/api`):
   ```bash
   cp .env.example .env.local
   ```
4. Jalankan server development:
   ```bash
   npm run dev
   ```
   Website portofolio dapat diakses di: `http://localhost:3000`

---

## 🤝 Kontribusi & Lisensi
Proyek ini bersifat open-source. Hubungi admin melalui form kontak untuk berkolaborasi!

Dibuat dengan ❤️ oleh [Abymanyu NWR](https://abymanyunwr.com).
