# Manokwari Rent Car Website

Website bisnis rental mobil modern dengan Bahasa Indonesia, dibangun menggunakan Vite + React + Tailwind CSS.

## Fitur

- ✨ Hero section dengan logo besar di tengah
- 🚗 Daftar 6 mobil dengan tombol booking WhatsApp
- 🖼️ Galeri foto dengan slider otomatis
- 📞 Section kontak dengan tombol WhatsApp
- 📱 Responsive design untuk semua ukuran layar
- 🎭 Motion effects pada setiap section (Framer Motion)
- 🎨 Desain modern dengan solid color (tanpa gradasi AI)
- ⚡ Menggunakan framework ringan (Vite)
- 🎯 Ikon dari FontAwesome latest

## Cara Menjalankan

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

3. Buka browser dan akses: `http://localhost:5173`

## Cara Build untuk Production

```bash
npm run build
```

File production akan ada di folder `dist/`.

## Konfigurasi

### Ubah Nomor WhatsApp

Edit file `src/App.jsx`, cari baris:
```javascript
const whatsappNumber = '6281234567890'
```

Ganti dengan nomor WhatsApp bisnis Anda (format: 62 + nomor tanpa 0 di awal).

### Ubah Data Mobil

Edit array `cars` di file `src/App.jsx` untuk mengubah:
- Nama mobil
- Jumlah penumpang
- Transmisi
- Jenis bahan bakar
- Harga
- Gambar mobil

### Ubah Galeri Foto

Edit array `galleryImages` di file `src/App.jsx` dengan URL foto Anda.

## Teknologi yang Digunakan

- **Vite** - Build tool super cepat
- **React 18** - Library UI
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Library animasi smooth
- **FontAwesome** - Koleksi ikon lengkap

## Struktur Project

```
manokwarirentcar/
├── src/
│   ├── App.jsx          # Komponen utama
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
├── tailwind.config.js   # Tailwind configuration
└── postcss.config.js    # PostCSS configuration
```

## Lisensi

© 2024 Manokwari Rent Car
