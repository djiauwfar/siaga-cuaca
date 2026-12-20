# SiagaCuaca

Aplikasi React Native dengan Expo untuk melihat prakiraan cuaca, menyimpan checklist persiapan, dan meminta panduan umum dari Gemini. Prakiraan bukan peringatan resmi; ikuti informasi BMKG, BPBD, dan petugas setempat.

## Jalankan di web

Gunakan Node.js 20.19 atau lebih baru. Dari folder proyek:

```sh
npm install
npm run web
```

Buka alamat yang ditampilkan Expo di browser. Untuk server AI lokal, buat `.env` di folder utama dengan isi `EXPO_PUBLIC_AI_URL=http://localhost:8787`. Mulai ulang Expo setelah mengubah `.env`.

## Asisten AI

Fitur cuaca dan checklist dapat digunakan tanpa Gemini. Untuk fitur AI, buat API key di Google AI Studio, salin `server/.env.example` ke `server/.env`, dan isi `GEMINI_API_KEY`. Jangan membagikan atau memasukkan API key ke Git. Di terminal lain jalankan:

```sh
npm run server
```

Periksa `http://localhost:8787/health`: `configured: true` berarti key telah diisi, bukan jaminan key dan kuotanya valid. Di aplikasi buka Asisten AI, aktifkan persetujuan, pilih topik, dan buat panduan. Server hanya mendengarkan localhost dan ditujukan untuk penggunaan lokal, bukan untuk dipublikasikan ke internet.

## Pemeriksaan

```sh
npm run typecheck
npm test
```

Cuaca berasal dari Open-Meteo. Checklist, pilihan wilayah, cache cuaca, dan persetujuan disimpan di perangkat. Hanya topik dan kode cuaca umum dikirim ke server AI ketika pengguna meminta panduan.
