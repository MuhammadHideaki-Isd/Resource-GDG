import React, { useState } from "react";
import { Resource } from "../../types/resource";
import { formatIDR, formatKg, formatDate } from "../../lib/utils";
import {
  MapPin,
  Calendar,
  Building2,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Layers,
  Coffee,
  Scissors,
  Trees,
  CheckCircle2,
  ShieldCheck
} from "lucide-react";

interface ResourceCardProps {
  resource: Resource;
  onMatchClick: (resource: Resource) => void;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({ resource, onMatchClick }) => {
  const [showDetail, setShowDetail] = useState(false);

  const isAvailable = resource.status === "available" && resource.quantityKg > 0;

  // Visual Category helper
  const getCategoryTheme = (categoryId: number) => {
    switch (categoryId) {
      case 1:
        return {
          icon: <Layers className="w-3.5 h-3.5 text-amber-700" />,
          badge: "bg-amber-50 text-amber-800"
        };
      case 2:
        return {
          icon: <Coffee className="w-3.5 h-3.5 text-stone-700" />,
          badge: "bg-stone-100 text-stone-800"
        };
      case 3:
        return {
          icon: <Scissors className="w-3.5 h-3.5 text-indigo-700" />,
          badge: "bg-indigo-50 text-indigo-800"
        };
      case 4:
        return {
          icon: <Trees className="w-3.5 h-3.5 text-emerald-700" />,
          badge: "bg-emerald-50 text-emerald-800"
        };
      default:
        return {
          icon: <Layers className="w-3.5 h-3.5 text-zinc-700" />,
          badge: "bg-zinc-100 text-zinc-800"
        };
    }
  };

  const theme = getCategoryTheme(resource.categoryId);

  return (
    <div className="rounded-2xl border border-zinc-200/70 bg-white hover:border-zinc-300 shadow-2xs hover:shadow-xs transition-all duration-200 p-5 flex flex-col justify-between">
      <div>
        {/* Header: Category & Availability */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-medium ${theme.badge}`}>
            {theme.icon}
            <span>{resource.category}</span>
          </span>

          <span
            className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
              isAvailable
                ? "bg-emerald-50 text-emerald-800"
                : "bg-zinc-100 text-zinc-500"
            }`}
          >
            {isAvailable ? "Siap Diambil" : "Habis"}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-semibold text-slate-800 leading-snug mb-2">
          {resource.title}
        </h3>

        {/* Location & Workshop */}
        <div className="text-xs text-slate-500 space-y-1 mb-4">
          <div className="flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span className="truncate">{resource.providerBusinessName || "Bengkel Mitra"}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <span>{resource.location} ({resource.city})</span>
          </div>
        </div>

        {/* Price & Quantity Box: Clean, No Overload */}
        <div className="grid grid-cols-2 gap-2 p-3 bg-zinc-50/70 rounded-xl border border-zinc-100 text-xs mb-3">
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wide block font-medium">Stok Tersedia</span>
            <span className="text-base font-semibold text-slate-800 mt-0.5 block">{formatKg(resource.quantityKg)}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase tracking-wide block font-medium">Harga Bahan</span>
            <span className="text-base font-semibold text-emerald-800 mt-0.5 block">{formatIDR(resource.indicativePricePerKg)}<span className="text-xs font-normal text-slate-500"> /kg</span></span>
          </div>
        </div>

        {/* Collapsible Clean Details */}
        {showDetail && (
          <div className="mt-2.5 pt-2.5 border-t border-zinc-100 text-xs space-y-2 animate-fade-in text-slate-600">
            {resource.description && (
              <p className="text-[11px] text-slate-500 italic bg-zinc-50 p-2 rounded-lg">
                "{resource.description}"
              </p>
            )}
            <div className="text-[11px] space-y-1 text-slate-500">
              <div>Tanggal Tersedia: <strong className="font-medium text-slate-700">{formatDate(resource.availableDate)}</strong></div>
              <div>Mutu: <strong className="font-medium text-slate-700">{resource.qualityGrade || "Grade A"}</strong></div>
            </div>
          </div>
        )}
      </div>

      {/* Action Footer */}
      <div className="mt-3.5 pt-3 border-t border-zinc-100 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setShowDetail(!showDetail)}
          className="text-xs font-medium text-slate-400 hover:text-slate-700 flex items-center gap-0.5 transition-colors cursor-pointer"
        >
          {showDetail ? (
            <>Tutup Info <ChevronUp className="w-3.5 h-3.5" /></>
          ) : (
            <>Lihat Info <ChevronDown className="w-3.5 h-3.5" /></>
          )}
        </button>

        <button
          type="button"
          onClick={() => onMatchClick(resource)}
          disabled={!isAvailable}
          className={`px-3.5 py-1.5 text-xs font-medium rounded-xl flex items-center gap-1.5 transition-all cursor-pointer ${
            isAvailable
              ? "bg-emerald-800 text-white hover:bg-emerald-900 shadow-2xs active:scale-[0.98]"
              : "bg-zinc-100 text-zinc-400 cursor-not-allowed"
          }`}
        >
          <span>Pilih Bahan Ini</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
