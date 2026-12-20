import "./globals.css";

export const metadata = {
  title: "Selamat Ulang Tahun!",
  description: "Sebuah kejutan kecil untukmu.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="antialiased">{children}</body>
    </html>
  );
}
