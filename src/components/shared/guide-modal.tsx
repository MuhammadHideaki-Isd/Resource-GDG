import React from "react";
import {
  X,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  PackagePlus,
  Search,
  Smile
} from "lucide-react";

interface GuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToResources: () => void;
  onNavigateToMatching: () => void;
  onRunDemo: () => void;
}

export const GuideModal: React.FC<GuideModalProps> = ({
  isOpen,
  onClose,
  onNavigateToResources,
  onNavigateToMatching,
  onRunDemo
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-xl bg-white rounded-3xl shadow-xl border border-zinc-200/80 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-5 py-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
              <Smile className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Panduan Mudah Menggunakan ReSource</h2>
              <p className="text-[11px] text-slate-400">Dirancang sederhana dan ramah untuk siapa saja</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body: 2 Primary Roles */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 text-xs">
          {/* Skenario A: Jika Anda Punya Limbah / By-Product */}
          <div className="p-4 rounded-2xl bg-amber-50/40 border border-amber-200/60 space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-amber-700 text-white font-medium flex items-center justify-center text-[10px]">
                A
              </span>
              <h3 className="font-semibold text-xs text-amber-950">
                Jika Anda Pemilik Bengkel / Workshop (Punya Sisa Bahan)
              </h3>
            </div>
            <p className="text-slate-600 leading-relaxed font-normal">
              Punya serutan kayu, ampas kopi, atau potongan kain yang menumpuk di gudang?
            </p>
            <div className="space-y-1.5 bg-white p-3 rounded-xl border border-amber-100 font-normal">
              <div className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Buka menu <strong>"Katalog Bahan"</strong>, lalu klik tombol <strong>"+ Pasang Bahan Baru"</strong>.</span>
              </div>
              <div className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Tulis berapa kilogram stok yang Anda miliki dan perkiraan harga. Selesai! Bahan Anda langsung tampil di katalog.</span>
              </div>
            </div>
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToResources();
                }}
                className="px-3.5 py-1.5 bg-amber-800 hover:bg-amber-900 text-white font-medium rounded-xl text-xs transition-colors cursor-pointer flex items-center gap-1"
              >
                <span>Buka Katalog Bahan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Skenario B: Jika Anda UMKM / Pembuat Produk (Butuh Bahan Baku) */}
          <div className="p-4 rounded-2xl bg-emerald-50/40 border border-emerald-200/60 space-y-2.5">
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-md bg-emerald-800 text-white font-medium flex items-center justify-center text-[10px]">
                B
              </span>
              <h3 className="font-semibold text-xs text-emerald-950">
                Jika Anda Pelaku UMKM (Butuh Bahan Baku Murah)
              </h3>
            </div>
            <p className="text-slate-600 leading-relaxed font-normal">
              Ingin membuat briket, media tanam, kerajinan, atau produk olahan dengan modal lebih hemat?
            </p>
            <div className="space-y-1.5 bg-white p-3 rounded-xl border border-emerald-100 font-normal">
              <div className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Buka menu <strong>"Cari Jodoh Bahan"</strong>.</span>
              </div>
              <div className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Pilih jenis bahan yang Anda cari dan masukkan berapa kilogram yang dibutuhkan.</span>
              </div>
              <div className="flex items-start gap-2 text-slate-600">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                <span>Klik <strong>"Cari Jodoh Bahan Terbaik"</strong>. Sistem akan langsung membandingkan jarak, harga, dan mutu untuk Anda!</span>
              </div>
            </div>
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateToMatching();
                }}
                className="px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-medium rounded-xl text-xs transition-colors cursor-pointer flex items-center gap-1"
              >
                <span>Buka Cari Jodoh Bahan</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Quick Demo Option */}
          <div className="p-3.5 bg-zinc-50 rounded-2xl border border-zinc-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div>
              <span className="font-medium text-slate-800 block">Ingin Lihat Contoh Hasilnya Langsung?</span>
              <span className="text-[11px] text-slate-400 font-normal">Klik untuk mencoba simulasi cepat 500kg Serbuk Kayu → 300kg UMKM.</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onRunDemo();
              }}
              className="px-3.5 py-1.5 bg-zinc-900 hover:bg-zinc-800 text-white font-medium rounded-xl text-xs transition-colors cursor-pointer flex items-center gap-1.5 shrink-0 self-start sm:self-auto"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Coba Demo 1-Detik</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
