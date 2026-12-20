// ====== UBAH DI SINI ======
export const NAMA = "Ayaa";

export const PESAN_HANGAT =
  "Semoga tahun ini membawa lebih banyak tawa, rezeki yang berkah, dan hal-hal baik yang datang tanpa diduga. Terima kasih sudah menjadi bagian dari cerita kami.";

export const DOA =
  "Semoga sehat selalu, dimudahkan setiap langkah, dan semua impianmu perlahan menjadi nyata.";

// Tambahkan atau ubah caption untuk setiap foto.
// Taruh file foto di public/images/foto-1.jpg sampai foto-7.jpg.
export const PHOTOS = Array.from({ length: 7 }, (_, i) => ({
  src: `/images/foto-${i + 1}.jpg`,
  caption: `Kenangan ${i + 1}: tulis cerita singkat di sini.`,
}));

export const VIDEO_SRC = "/videos/video-ultah.mp4";
