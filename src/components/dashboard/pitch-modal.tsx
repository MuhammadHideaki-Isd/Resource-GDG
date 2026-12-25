import React, { useState } from "react";
import {
  X,
  ChevronLeft,
  ChevronRight,
  Presentation,
  ShieldCheck,
  Globe,
  Sparkles,
  ArrowRight
} from "lucide-react";

interface PitchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRunGoldenDemo: () => void;
}

export const PitchModal: React.FC<PitchModalProps> = ({ isOpen, onClose, onRunGoldenDemo }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  if (!isOpen) return null;

  const slides = [
    {
      title: "Slide 1: Hook & One-Line Pitch",
      badge: "Inisiasi Pitching",
      content: (
        <div className="space-y-4 animate-fade-in">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Dokumen 06: Strategi Pitching Top 5 Startup</span>
          </div>

          <h1 className="text-xl sm:text-2xl font-semibold text-slate-900 leading-tight">
            "What if unused resources were not waste — but missed business value?"
          </h1>

          <p className="text-xs text-slate-600 leading-relaxed font-normal">
            <strong>ReSource</strong> adalah platform B2B resource matching yang membantu usaha kecil dan menengah menemukan dan memonetisasi material sisa (by-product) yang sulit dimanfaatkan sendiri.
          </p>

          <div className="p-3.5 bg-zinc-50/70 border border-zinc-200/80 rounded-2xl space-y-1.5 text-xs">
            <div className="font-semibold text-slate-800 uppercase tracking-wide text-[11px]">Positioning Utama:</div>
            <div className="text-slate-500 font-normal">
              <span className="line-through text-rose-500">Bukan sekadar "Marketplace Limbah"</span> (karena listing pasif tidak menyelesaikan kecocokan).
            </div>
            <div className="text-emerald-950 font-medium bg-white p-2.5 rounded-xl border border-emerald-100">
              ReSource adalah: B2B Resource Matching & Value Platform dengan formula pencocokan deterministik dan kalkulasi nilai ekonomi nyata.
            </div>
          </div>

          <div className="text-xs font-mono text-slate-500 bg-zinc-100/60 p-2.5 rounded-xl border border-zinc-200/60">
            Tagline: <strong>Turn Unused Resources Into Business Value</strong> · Pilar SDG 12
          </div>
        </div>
      )
    },
    {
      title: "Slide 2: Masalah Riil (Problem Statement)",
      badge: "Masalah Lapangan",
      content: (
        <div className="space-y-3.5 text-xs animate-fade-in">
          <h2 className="text-lg font-semibold text-slate-900 leading-snug">
            Masalahnya Bukan Pasokan, Melainkan <span className="text-emerald-800">Ketiadaan Keterhubungan</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <div className="p-3.5 bg-zinc-50/70 rounded-2xl border border-zinc-200/70">
              <div className="font-semibold text-slate-800 text-xs mb-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-amber-600" />
                <span>Penyedia Bahan (Supplier)</span>
              </div>
              <p className="text-slate-500 leading-relaxed italic font-normal">
                "Saya punya 500 kg serbuk kayu kering setiap minggu dari produksi mebel, tapi siapa yang membutuhkan secara rutin dalam jarak dekat?"
              </p>
              <div className="mt-2.5 text-[10px] text-rose-700 bg-rose-50 p-1.5 rounded-lg font-medium">
                → Akibat: Material menumpuk, dibakar, atau dibuang.
              </div>
            </div>

            <div className="p-3.5 bg-zinc-50/70 rounded-2xl border border-zinc-200/70">
              <div className="font-semibold text-slate-800 text-xs mb-1 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-sky-600" />
                <span>Pembeli Bahan (Buyer UMKM)</span>
              </div>
              <p className="text-slate-500 leading-relaxed italic font-normal">
                "Saya butuh 300 kg serbuk kayu untuk briket ramah lingkungan, tapi sulit membandingkan lokasi, stok, dan kualitas supplier."
              </p>
              <div className="mt-2.5 text-[10px] text-rose-700 bg-rose-50 p-1.5 rounded-lg font-medium">
                → Akibat: Ongkos logistik tinggi, pasokan tidak pasti.
              </div>
            </div>
          </div>

          <div className="p-3 bg-emerald-50/70 rounded-2xl border border-emerald-100 text-emerald-950 font-medium text-center">
            Supply ada. Demand ada. ReSource menyediakan jembatan pencocokan cerdas yang selama ini hilang.
          </div>
        </div>
      )
    },
    {
      title: "Slide 3: Solusi ReSource",
      badge: "Arsitektur Solusi",
      content: (
        <div className="space-y-3.5 text-xs animate-fade-in">
          <h2 className="text-lg font-semibold text-slate-900">
            Alur Nilai: List → Match → Value → Transaction → Impact
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2 text-center pt-1">
            <div className="p-3 bg-zinc-50/70 rounded-xl border border-zinc-200/70">
              <div className="font-semibold text-slate-900">1. List</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Input stok & kesiapan</div>
            </div>
            <div className="p-3 bg-zinc-50/70 rounded-xl border border-zinc-200/70">
              <div className="font-semibold text-slate-900">2. Match</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Hitung 4 faktor</div>
            </div>
            <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl">
              <div className="font-semibold text-emerald-950">3. Value</div>
              <div className="text-[10px] text-emerald-800 mt-0.5">GMV, saving & fee</div>
            </div>
            <div className="p-3 bg-zinc-50/70 rounded-xl border border-zinc-200/70">
              <div className="font-semibold text-slate-900">4. Transact</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Kunci stok & aman</div>
            </div>
            <div className="p-3 bg-zinc-50/70 rounded-xl border border-zinc-200/70">
              <div className="font-semibold text-slate-900">5. Impact</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Metrik SDG 12 & CO₂</div>
            </div>
          </div>

          <div className="p-3 bg-zinc-50/70 rounded-xl border border-zinc-200/70 text-slate-600 leading-relaxed font-normal">
            ReSource menghubungkan kebutuhan spesifik dengan stok aktual yang siap ditransaksikan secara efisien.
          </div>
        </div>
      )
    },
    {
      title: "Slide 4: Formula Matching Transparan",
      badge: "Algoritma 4-Faktor",
      content: (
        <div className="space-y-3.5 text-xs animate-fade-in">
          <h2 className="text-lg font-semibold text-slate-900">
            Formula Match Score yang Dapat Dijelaskan (Explainable / Anti-Black Box)
          </h2>

          <div className="p-3 bg-zinc-900 text-emerald-300 font-mono text-xs rounded-xl">
            Match Score = 40% Material + 30% Kuantitas + 20% Jarak + 10% Jadwal
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-700">
            <div className="p-2.5 bg-zinc-50/70 rounded-xl border border-zinc-200/70">
              <div className="font-semibold text-emerald-900">40% Material</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Kesesuaian kategori mutu</div>
            </div>
            <div className="p-2.5 bg-zinc-50/70 rounded-xl border border-zinc-200/70">
              <div className="font-semibold text-emerald-900">30% Kuantitas</div>
              <div className="text-[10px] text-slate-400 mt-0.5">min((stok / butuh) × 100)</div>
            </div>
            <div className="p-2.5 bg-zinc-50/70 rounded-xl border border-zinc-200/70">
              <div className="font-semibold text-emerald-900">20% Jarak</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Radius logistik regional</div>
            </div>
            <div className="p-2.5 bg-zinc-50/70 rounded-xl border border-zinc-200/70">
              <div className="font-semibold text-emerald-900">10% Jadwal</div>
              <div className="text-[10px] text-slate-400 mt-0.5">Siap sebelum batas butuh</div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Slide 5: Skenario Nyata (Golden Demo)",
      badge: "Studi Kasus PRD",
      content: (
        <div className="space-y-3.5 text-xs animate-fade-in">
          <h2 className="text-lg font-semibold text-slate-900">
            Workshop Furnitur Sukoharjo → UMKM Olahan Kayu Surakarta
          </h2>

          <div className="p-3.5 bg-emerald-50/60 border border-emerald-100 rounded-2xl space-y-2.5">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <span className="font-medium text-emerald-950 block">Penyedia:</span>
                <span className="text-slate-600">500 kg Serbuk Kayu @ Rp500/kg</span>
              </div>
              <div>
                <span className="font-medium text-emerald-950 block">Pembeli:</span>
                <span className="text-slate-600">Kebutuhan 300 kg (Jarak 14 km)</span>
              </div>
            </div>

            <div className="pt-2 border-t border-emerald-100 grid grid-cols-3 gap-2">
              <div>
                <div className="text-slate-400 text-[10px]">Match Score</div>
                <div className="text-base font-semibold text-emerald-900">88% (Cocok)</div>
              </div>
              <div>
                <div className="text-slate-400 text-[10px]">Nilai Transaksi</div>
                <div className="text-base font-semibold text-slate-900">Rp150.000</div>
              </div>
              <div>
                <div className="text-slate-400 text-[10px]">Dampak Sirkular</div>
                <div className="text-base font-semibold text-emerald-800">+300 kg Bahan</div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-1">
            <button
              type="button"
              onClick={() => {
                onClose();
                onRunGoldenDemo();
              }}
              className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-medium rounded-xl text-xs transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>Jalankan Skenario Ini</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )
    },
    {
      title: "Slide 6: Model Bisnis & Monetisasi Startup",
      badge: "Revenue Model",
      content: (
        <div className="space-y-3.5 text-xs animate-fade-in">
          <h2 className="text-lg font-semibold text-slate-900">
            Monetisasi Berbasis Hasil Transaksi (Outcome-Based Model)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 bg-white border border-zinc-200/80 rounded-2xl shadow-2xs">
              <div className="text-xs font-semibold text-emerald-800 uppercase tracking-wide mb-1">
                A. Utama: 5% Transaction Fee
              </div>
              <p className="text-slate-500 leading-relaxed mb-2.5 font-normal">
                ReSource mengambil 5% biaya layanan dari setiap transaksi yang berhasil dimatch dan disepakati.
              </p>
              <div className="p-2.5 bg-zinc-50 rounded-xl text-[10px] space-y-0.5 font-mono text-slate-600">
                <div>Nilai Transaksi: Rp150.000</div>
                <div>ReSource Fee (5%): Rp7.500</div>
                <div>Diterima Penjual: Rp142.500</div>
              </div>
            </div>

            <div className="p-3.5 bg-white border border-zinc-200/80 rounded-2xl shadow-2xs">
              <div className="text-xs font-semibold text-slate-800 uppercase tracking-wide mb-1">
                B. Lanjutan: B2B Subscription
              </div>
              <p className="text-slate-500 leading-relaxed mb-2 font-normal">
                Untuk industri menengah dengan kebutuhan rutin:
              </p>
              <ul className="list-disc list-inside text-slate-500 space-y-0.5 text-[11px] font-normal">
                <li>Pengadaan Berkala Otomatis (Recurring)</li>
                <li>Laporan Kepatuhan ESG & Karbon</li>
                <li>Analitik Tren Pasokan Bahan Baku</li>
              </ul>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Slide 7: Skalabilitas & Rencana Ekspansi",
      badge: "Rencana Skala",
      content: (
        <div className="space-y-3.5 text-xs animate-fade-in">
          <h2 className="text-lg font-semibold text-slate-900">
            Fokus Likuiditas: Dari Solo Raya Menuju Koridor Industri
          </h2>

          <div className="p-3 bg-zinc-50/70 rounded-2xl border border-zinc-200/70">
            <div className="font-medium text-slate-800 mb-0.5">Strategi Bertahap:</div>
            <div className="text-slate-500 leading-relaxed font-normal">
              Fokus awal membuktikan likuiditas di <strong>Solo Raya (Sukoharjo & Surakarta)</strong> untuk klaster <strong>Kayu & Biomassa</strong>, sebelum mereplikasi playbook ke klaster tekstil dan roastery berikutnya.
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center text-xs">
            <div className="p-3 bg-emerald-50/70 rounded-xl border border-emerald-100">
              <div className="font-semibold text-emerald-950">Fase 1 (MVP)</div>
              <div className="text-[10px] text-slate-500 mt-0.5">1 Wilayah · 4 Kategori Pokok</div>
            </div>
            <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-200/60">
              <div className="font-semibold text-slate-700">Fase 2</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Pickup Logistik & Profil Terverifikasi</div>
            </div>
            <div className="p-3 bg-zinc-50 rounded-xl border border-zinc-200/60">
              <div className="font-semibold text-slate-700">Fase 3</div>
              <div className="text-[10px] text-slate-500 mt-0.5">Multi-Regional & ESG SaaS</div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Slide 8: Keselarasan SDG 12 & Penutup",
      badge: "Dampak Sirkular",
      content: (
        <div className="space-y-3.5 text-xs animate-fade-in">
          <h2 className="text-lg font-semibold text-slate-900">
            Mewujudkan SDG 12: Konsumsi & Produksi Bertanggung Jawab
          </h2>

          <div className="p-4 bg-emerald-950 text-white rounded-2xl space-y-2">
            <div className="flex items-center gap-2 text-emerald-300 font-medium text-xs">
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>Target 12.5: Mengurangi timbulan limbah melalui daur pakai dan guna ulang.</span>
            </div>
            <p className="text-emerald-100 text-xs leading-relaxed font-normal">
              Dengan ReSource, material sisa pabrik furnitur tidak lagi berakhir menjadi polusi pembakaran terbuka atau beban TPA, melainkan diolah oleh UMKM menjadi produk bernilai tinggi.
            </p>
          </div>

          <div className="p-3 bg-zinc-50 rounded-2xl border border-zinc-200/70 text-center space-y-0.5">
            <div className="text-sm font-semibold text-slate-800">
              "A resource becomes valuable when the right business can find it."
            </div>
            <div className="text-xs text-slate-400 font-normal">
              ReSource — Turn Unused Resources Into Business Value.
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/50 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl border border-zinc-200/80 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-5 py-3.5 bg-zinc-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-emerald-800 text-emerald-200 flex items-center justify-center">
              <Presentation className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="font-semibold text-xs">Dek Pitching ReSource</span>
              <span className="text-[11px] text-zinc-400 ml-2">Slide {currentSlide + 1} dari {slides.length}</span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Slide Body */}
        <div className="p-6 overflow-y-auto flex-1">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.2 rounded-md">
              {slides[currentSlide].badge}
            </span>
            <span className="text-[11px] text-slate-400">{slides[currentSlide].title}</span>
          </div>

          <div className="mt-3">
            {slides[currentSlide].content}
          </div>
        </div>

        {/* Footer Nav */}
        <div className="px-5 py-3 bg-zinc-50 border-t border-zinc-200/70 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setCurrentSlide((prev) => Math.max(0, prev - 1))}
            disabled={currentSlide === 0}
            className="px-3 py-1.5 border border-zinc-200 rounded-xl text-xs font-medium text-slate-600 hover:bg-zinc-100 disabled:opacity-30 flex items-center gap-1 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>Sebelumnya</span>
          </button>

          {/* Dots Indicator */}
          <div className="flex items-center gap-1">
            {slides.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setCurrentSlide(i)}
                className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  i === currentSlide ? "w-5 bg-emerald-800" : "w-1.5 bg-zinc-300 hover:bg-zinc-400"
                }`}
                title={`Slide ${i + 1}`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setCurrentSlide((prev) => Math.min(slides.length - 1, prev + 1))}
            disabled={currentSlide === slides.length - 1}
            className="px-3 py-1.5 bg-emerald-800 text-white rounded-xl text-xs font-medium hover:bg-emerald-900 disabled:opacity-30 flex items-center gap-1 transition-all cursor-pointer"
          >
            <span>Selanjutnya</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
