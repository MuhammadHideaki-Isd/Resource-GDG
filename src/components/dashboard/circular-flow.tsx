import React from "react";
import { Recycle, Factory, Search, PackagePlus, Globe } from "lucide-react";

export const CircularFlow: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Deteksi Bahan Sisa",
      subtitle: "Dari Workshop / Pabrik",
      desc: "Bengkel mebel atau roastery mendata sisa serutan kayu atau ampas kopi harian yang masih bersih dan layak olah.",
      icon: <Factory className="w-4 h-4 text-emerald-800" />,
      tag: "Penyedia Bahan"
    },
    {
      num: "02",
      title: "Pasang di Katalog",
      subtitle: "Kesiapan & Kuantitas",
      desc: "Penyedia memasukkan data stok (kg), harga yang diinginkan per kg, serta foto/dokumen kondisi fisik bahan.",
      icon: <PackagePlus className="w-4 h-4 text-emerald-800" />,
      tag: "Katalog ReSource"
    },
    {
      num: "03",
      title: "Pencocokan 4-Faktor",
      subtitle: "Smart Matching",
      desc: "Sistem mencocokkan Kategori (40%), Stok (30%), Jarak (20%), dan Jadwal (10%) untuk menyajikan jodoh paling hemat biaya.",
      icon: <Search className="w-4 h-4 text-emerald-800" />,
      tag: "Mesin Pencocok"
    },
    {
      num: "04",
      title: "Produksi & Nilai Baru",
      subtitle: "Mewujudkan SDG 12",
      desc: "UMKM pembeli mengolah bahan menjadi briket biomassa atau media tanam bernilai ekonomi tinggi. Nol limbah terbuang.",
      icon: <Recycle className="w-4 h-4 text-emerald-800" />,
      tag: "Pembeli Sirkular"
    }
  ];

  return (
    <div className="bg-white rounded-3xl border border-zinc-200/70 p-6 sm:p-7 shadow-2xs">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-5 border-b border-zinc-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Recycle className="w-4 h-4 text-emerald-700" />
            <span className="text-[11px] font-medium uppercase tracking-wider text-emerald-800">Prinsip Ekonomi Sirkular</span>
          </div>
          <h3 className="text-base font-semibold text-slate-900 tracking-tight">
            Bagaimana ReSource Mengubah Sisa Menjadi Nilai
          </h3>
          <p className="text-xs text-slate-400 mt-0.5 font-normal">
            Alur praktis yang dirancang sederhana agar siapa saja dapat ikut menjaga kelestarian lingkungan sekaligus berbisnis
          </p>
        </div>

        <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 px-3 py-1 rounded-xl border border-emerald-100 self-start sm:self-auto">
          <Globe className="w-3.5 h-3.5 text-emerald-700" />
          <span>SDG Target 12.5</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {steps.map((step) => (
          <div
            key={step.num}
            className="group p-4 rounded-2xl border border-zinc-150 bg-zinc-50/50 hover:bg-white hover:border-emerald-200 transition-all duration-200 flex flex-col justify-between text-xs"
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-medium text-emerald-900 bg-emerald-100/70 px-2 py-0.5 rounded-md">
                  {step.num}
                </span>
                <div className="w-8 h-8 rounded-lg bg-white shadow-2xs border border-zinc-100 flex items-center justify-center">
                  {step.icon}
                </div>
              </div>

              <h4 className="font-semibold text-slate-900 text-sm mb-0.5">
                {step.title}
              </h4>
              <div className="text-[11px] font-medium text-emerald-800 mb-2">
                {step.subtitle}
              </div>

              <p className="text-[11px] text-slate-500 leading-relaxed mb-3 font-normal">
                {step.desc}
              </p>
            </div>

            <div className="pt-2.5 border-t border-zinc-200/50 text-[10px] text-slate-400 flex items-center justify-between">
              <span>Peran:</span>
              <span className="font-medium text-slate-700">{step.tag}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
