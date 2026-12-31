# Veridian SaaS Dashboard

Dibuat oleh [Lalu Arif Trasna Ashari](https://github.com/LALUARIFTA) · [Portofolio](https://porto.laluarif.site/)

Template frontend untuk operasional properti: kelola agen, lihat antrean persetujuan, buat work order, dan coba pipeline leasing dengan data contoh.

**[Buka demo publik](https://laluarifta.github.io/veridian_saas_dashboard/)** · Tidak perlu akun atau API key.

## Pratinjau

![Veridian SaaS Dashboard — Agents and policies, statistik tugas, dan guardrails](docs/images/dashboard-preview.png)

Demo berjalan seluruhnya di browser. Perubahan data demo disimpan di `localStorage` perangkat masing-masing; tidak ada agen AI, backend, atau integrasi RentFlow yang berjalan. Untuk mengembalikan data awal, pilih **Veridian → Reset Demo Data** di sidebar. Foto ilustrasi dimuat dari Unsplash.

## Jalankan secara lokal

Gunakan Node.js 22.12+ (CI memakai Node.js 24).

```sh
cd frontend
npm ci
npm run dev
```

Buka alamat yang ditampilkan Vite, biasanya `http://localhost:5173/`. Untuk menguji build produksi, jalankan `npm run build` lalu `npm run preview`. Hasil build ada di `frontend/dist/`.

## Struktur proyek

```text
.github/workflows/pages.yml      Build dan deploy GitHub Pages
frontend/
  index.html                     Layout dashboard dan panel
  public/                        Favicon dan aset cadangan
  src/
    data/demo.js                 Data awal dashboard
    styles/dashboard.css         Gaya dan animasi dashboard
    ui/icons.js                  Ikon Lucide yang dipakai
    main.js                      Navigasi, interaksi, dan penyimpanan lokal
  vite.config.js                 Konfigurasi build Vite dan Tailwind CSS
  package.json                   Dependensi dan perintah frontend
  package-lock.json              Versi dependensi yang dikunci
docs/images/dashboard-preview.png  Gambar pratinjau README
```

## Gunakan sebagai template

1. Pilih **Use this template** di GitHub untuk membuat repo baru.
2. Ubah merek dan layout di `frontend/index.html`, data contoh di `frontend/src/data/demo.js`, dan gaya di `frontend/src/styles/dashboard.css`.
3. Untuk menerbitkan salinan, pilih **Settings → Pages → Source → GitHub Actions** di repo baru. Push ke `main` atau jalankan **Deploy GitHub Pages** dari tab **Actions**. Ganti tautan demo di README dengan URL yang ditampilkan di pengaturan Pages.
