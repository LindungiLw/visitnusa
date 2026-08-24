<div align="center">

# 🍽️ VisitNusa

**Peta interaktif kuliner khas 38 provinsi Indonesia — dari Mie Aceh sampai Papeda.**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-20232a?logo=react&logoColor=61dafb)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06b6d4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Leaflet](https://img.shields.io/badge/Leaflet-1.9-199900?logo=leaflet&logoColor=white)](https://leafletjs.com)

</div>

---

## ✨ Tentang

VisitNusa adalah platform web untuk menjelajahi kekayaan kuliner Nusantara lewat peta. Setiap provinsi diwakili satu hidangan khas yang ditandai dengan ikon pasangan berpakaian adat. Klik marker untuk melihat foto, asal, dan deskripsi singkatnya — atau cari langsung lewat kolom pencarian dan biarkan peta terbang ke lokasinya.

Tujuannya sederhana: membantu wisatawan lokal maupun mancanegara menemukan cita rasa autentik dari setiap sudut Indonesia.

## 🚀 Fitur

- **Peta interaktif full-screen** berbasis Leaflet dengan tile CARTO Voyager.
- **38 marker kuliner** (satu per provinsi) dengan ikon SVG pasangan pakaian adat yang warnanya unik per daerah.
- **Pencarian real-time** berdasarkan nama masakan atau provinsi — memfilter marker di peta *dan* kartu kuliner sekaligus, lalu `flyToBounds` ke hasilnya.
- **Popup glassmorphism** berisi foto, asal, deskripsi, dan tombol *Lihat Detail* yang memfokuskan daftar ke hidangan tersebut.
- **Tautan dua arah**: *Lihat di Peta* dari kartu → peta terbang ke marker; *Lihat Detail* dari popup → scroll ke kartu.
- **Navbar adaptif**: transparan di atas peta, berubah gelap saat di-scroll agar tetap terbaca; menu hamburger di layar kecil.
- **Ramah perangkat sentuh**: geser satu jari menggulir halaman, dua jari menggeser peta (peta memenuhi satu layar penuh).
- **SEO & metadata** berbahasa Indonesia (`lang="id"`, Open Graph, favicon SVG).
- **Foto asli tiap hidangan** dari Wikimedia Commons, lengkap dengan tautan atribusi.

## 🛠️ Teknologi

| Bagian | Teknologi |
| --- | --- |
| Framework | [Next.js 16](https://nextjs.org) (App Router, Turbopack) |
| UI | [React 19](https://react.dev), [Tailwind CSS 4](https://tailwindcss.com), [lucide-react](https://lucide.dev) |
| Peta | [Leaflet 1.9](https://leafletjs.com) + [react-leaflet 5](https://react-leaflet.js.org) |
| Tile peta | [CARTO Voyager](https://carto.com/basemaps) di atas data [OpenStreetMap](https://www.openstreetmap.org) |
| Bahasa | TypeScript 5 |
| Data | JSON statis (`src/data/culinary.json`) yang dihasilkan dari `generate_data.mjs` |

## 📦 Menjalankan Secara Lokal

Prasyarat: **Node.js 20+** dan npm.

```bash
# 1. Clone repositori
git clone https://github.com/LindungiLw/visitnusa.git
cd visitnusa

# 2. Pasang dependensi
npm install

# 3. Jalankan server pengembangan
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

Perintah lain:

```bash
npm run build   # build produksi
npm run start   # menjalankan hasil build
npm run lint    # ESLint (eslint-config-next + TypeScript)
```

## 🗂️ Struktur Proyek

```
src/
├── app/
│   ├── layout.tsx          # Root layout, font Geist, metadata SEO
│   ├── page.tsx            # Halaman beranda (Navbar + Explorer + Tentang + footer)
│   ├── globals.css         # Tailwind v4, override CSS Leaflet
│   └── icon.svg            # Favicon
├── components/
│   ├── home/
│   │   ├── Explorer.tsx    # State pencarian bersama untuk peta & daftar kartu
│   │   └── CulinaryCard.tsx
│   ├── layout/
│   │   ├── Navbar.tsx      # Navbar adaptif + menu mobile
│   │   └── SearchBar.tsx   # Input pencarian terkontrol
│   └── map/
│       ├── HeroMap.tsx     # Pembungkus dynamic import (tanpa SSR) + overlay
│       └── MapContent.tsx  # MapContainer, marker, popup, fit-to-results
├── data/
│   ├── culinary.json       # Data 38 kuliner (hasil generate)
│   └── generate_data.mjs   # Sumber data tunggal → culinary.json
└── types/
    └── culinary.ts         # Tipe `Culinary`
```

## 🧾 Data Kuliner

Setiap entri di `culinary.json` berbentuk:

```jsonc
{
  "id": 3,
  "name": "Rendang",
  "origin": "Sumatera Barat",
  "description": "Daging sapi yang dimasak perlahan dengan santan ...",
  "image_url": "https://upload.wikimedia.org/.../960px-Rendang_daging_sapi_asli_Padang.JPG",
  "image_source": "https://commons.wikimedia.org/wiki/File:Rendang_daging_sapi_asli_Padang.JPG",
  "coordinates": [-0.9471, 100.4172],   // [lat, lng]
  "landmark_image_url": "https://images.unsplash.com/..."   // belum dipakai di UI
}
```

Untuk menambah atau mengubah data, edit larik `culinary` di `src/data/generate_data.mjs`, lalu jalankan:

```bash
node src/data/generate_data.mjs
```

> **Catatan foto:** foto diambil dari Wikimedia Commons dengan lisensi bebas (CC BY / CC BY-SA, domain publik, dan satu GFDL), atribusi lewat `image_source`. Wikimedia hanya melayani ukuran thumbnail tertentu, karena itu dipakai lebar **960px** — atau file asli bila sumbernya lebih kecil dari itu. Beberapa hidangan yang belum punya foto di Commons memakai foto hidangan serupa — ditandai dengan komentar `// Catatan:` di `generate_data.mjs` (Gulai Ikan Patin, Se'i Sapi, Bau Peapi, Sinonggi, Ikan Kuah Kuning, Ikan Bakar Manokwari, Sagu Sep, Kue Lontar, Udang Selingkuh). Kontribusi foto yang lebih tepat sangat diterima.

File `generate_data.mjs` dicek oleh TypeScript (`// @ts-check` + tipe `Culinary`), jadi entri yang kurang field atau salah bentuk akan gagal saat `npm run build`.

## 🗺️ Roadmap

- [ ] Halaman detail per kuliner (resep, sejarah, tempat makan rekomendasi)
- [ ] Lebih dari satu hidangan per provinsi + filter kategori (makanan berat, jajanan, minuman)
- [ ] Memanfaatkan `landmark_image_url` untuk kartu destinasi wisata
- [ ] Versi bahasa Inggris (i18n)
- [ ] Mode gelap

## 🤝 Kontribusi

Pull request dan issue sangat diterima. Untuk perubahan data, mohon sertakan sumber foto yang berlisensi bebas (Wikimedia Commons, CC BY/CC BY-SA, atau karya sendiri).

## 📄 Lisensi & Atribusi

- Kode: lisensi belum ditetapkan — tambahkan file `LICENSE` (mis. MIT) sebelum dipublikasikan untuk dipakai ulang.
- Peta: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, © [CARTO](https://carto.com/attributions).
- Foto masakan: © masing-masing kontributor [Wikimedia Commons](https://commons.wikimedia.org) sesuai lisensi yang tertera di halaman sumber (tautan "Foto: Wikimedia Commons" di tiap kartu/popup).
