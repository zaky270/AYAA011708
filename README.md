# Website Ulang Tahun

Website interaktif berisi 4 tahap: sambutan, galeri foto, pesan, dan video kejutan.
Dibuat dengan Next.js (App Router) dan Tailwind CSS.

## 1. Ubah isi
- Nama dan pesan: `lib/config.js`
- Caption foto: `lib/config.js` (bagian `PHOTOS`)
- Foto: letakkan di `public/images/` sebagai `foto-1.jpg` sampai `foto-7.jpg`
- Video: letakkan di `public/videos/` sebagai `video-ultah.mp4`

## 2. Jalankan di komputer
```bash
npm install
npm run dev
```
Buka http://localhost:3000

## 3. Build
```bash
npm run build
```

## 4. Deploy ke Vercel
Cara termudah: unggah folder ini ke GitHub, lalu impor repositori di vercel.com (Add New > Project). Vercel akan mendeteksi Next.js secara otomatis. Atau pakai Vercel CLI: `npx vercel`.

Catatan: website yang di-deploy bisa diakses siapa saja yang punya tautannya. Pastikan semua foto dan video sudah mendapat persetujuan dari orang yang ada di dalamnya.
