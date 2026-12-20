"use client";

import { useEffect, useState } from "react";
import { NAMA, PESAN_HANGAT, DOA, PHOTOS, VIDEO_SRC } from "@/lib/config";

const TOTAL_TAHAP = 4;

function Progress({ step }) {
  return (
    <div className="flex items-center gap-2 mb-6" aria-label={`Tahap ${step} dari ${TOTAL_TAHAP}`}>
      {Array.from({ length: TOTAL_TAHAP }, (_, i) => (
        <span
          key={i}
          className={`h-2.5 rounded-full transition-all duration-500 ${
            i + 1 === step ? "w-8 bg-rose-500" : i + 1 < step ? "w-2.5 bg-amber-400" : "w-2.5 bg-rose-200"
          }`}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [step, setStep] = useState(1);
  const [fotoIndex, setFotoIndex] = useState(0);

  const reset = () => {
    setStep(1);
    setFotoIndex(0);
  };

  // Konfeti hanya muncul saat tahap akhir.
  useEffect(() => {
    if (step !== 4) return;
    import("canvas-confetti").then((mod) => {
      mod.default({ particleCount: 150, spread: 90, origin: { y: 0.6 } });
    });
  }, [step]);

  const foto = PHOTOS[fotoIndex];

  return (
    <main className="min-h-screen bg-gradient-to-b from-amber-50 via-rose-50 to-orange-100 text-stone-800 flex flex-col items-center px-5 py-8">
      <Progress step={step} />

      <div className="w-full max-w-md flex-1 flex flex-col items-center justify-center text-center">
        {/* Tahap 1: Pembuka */}
        {step === 1 && (
          <section className="fade-in space-y-6">
            <h1 className="font-serif text-4xl md:text-5xl text-rose-700 leading-tight">
              Selamat Ulang Tahun, {NAMA}!
            </h1>
            <p className="text-stone-600">Ada sedikit kejutan kecil yang sudah kusiapkan untukmu hari ini.</p>
            <button className="btn" onClick={() => setStep(2)}>
              Mulai Kejutan
            </button>
          </section>
        )}

        {/* Tahap 2: Perjalanan kenangan */}
        {step === 2 && (
          <section className="w-full space-y-5">
            <p className="text-xs uppercase tracking-widest text-amber-700">
              Foto {fotoIndex + 1} dari {PHOTOS.length}
            </p>
            <div key={fotoIndex} className="fade-in">
              <img
                src={foto.src}
                alt={`Kenangan ${fotoIndex + 1}`}
                className="w-full aspect-[3/4] object-cover rounded-3xl shadow-xl bg-rose-100"
              />
              <p className="font-serif italic text-lg text-stone-700 mt-4">{foto.caption}</p>
            </div>
            {fotoIndex < PHOTOS.length - 1 ? (
              <button className="btn" onClick={() => setFotoIndex((i) => i + 1)}>
                Foto Berikutnya
              </button>
            ) : (
              <button className="btn" onClick={() => setStep(3)}>
                Lanjut
              </button>
            )}
          </section>
        )}

        {/* Tahap 3: Pesan & harapan */}
        {step === 3 && (
          <section className="fade-in w-full space-y-6">
            <div className="bg-white/80 backdrop-blur rounded-3xl shadow-xl p-7 space-y-4">
              <h2 className="font-serif text-2xl text-rose-700">Untukmu</h2>
              <p className="leading-relaxed text-stone-700">{PESAN_HANGAT}</p>
              <p className="leading-relaxed italic text-stone-600">{DOA}</p>
            </div>
            <button className="btn" onClick={() => setStep(4)}>
              Buka Hadiah Terakhir
            </button>
          </section>
        )}

        {/* Tahap akhir: Video kejutan */}
        {step === 4 && (
          <section className="fade-in w-full space-y-6">
            <h2 className="font-serif text-2xl text-rose-700">Ini hadiah terakhirmu!</h2>
            <video
              className="w-full rounded-3xl shadow-xl bg-black"
              src={VIDEO_SRC}
              controls
              autoPlay
              playsInline
            />
            <button className="btn" onClick={reset}>
              Ulangi dari Awal
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
