import React from "react";
import { Recycle, Globe } from "lucide-react";

export const AppFooter: React.FC = () => {
  return (
    <footer className="border-t border-zinc-200/60 bg-white text-xs text-slate-400 py-8 px-4 sm:px-8 mt-12 font-normal">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center sm:text-left">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded-md bg-emerald-800 text-white flex items-center justify-center">
            <Recycle className="w-3 h-3 text-emerald-200" />
          </div>
          <span className="font-semibold text-slate-800">ReSource</span>
          <span>· Platform Temu-Jodoh Bahan Sisa B2B</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5 text-emerald-800 font-medium">
            <Globe className="w-3 h-3 text-emerald-600" />
            <span>Mendukung SDG 12: Target 12.5 (Pencegahan & Daur Ulang)</span>
          </span>
          <span aria-hidden="true" className="text-zinc-300">·</span>
          <span>Solo Raya (Sukoharjo & Surakarta)</span>
        </div>
      </div>
    </footer>
  );
};
