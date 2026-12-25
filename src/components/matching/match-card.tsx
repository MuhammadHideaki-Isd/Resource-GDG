import React, { useState } from "react";
import { MatchCandidate } from "../../types/matching";
import { formatIDR, formatKg, formatDate } from "../../lib/utils";
import {
  Sparkles,
  Building2,
  MapPin,
  Calendar,
  AlertTriangle,
  Check,
  CheckCircle2,
  Layers,
  Scale,
  Navigation,
  Clock,
  ArrowRight,
  TrendingDown,
  DollarSign,
  ChevronDown,
  ChevronUp
} from "lucide-react";

interface MatchCardProps {
  candidate: MatchCandidate;
  isRecommended?: boolean;
  onConfirmClick: (candidate: MatchCandidate) => void;
}

export const MatchCard: React.FC<MatchCardProps> = ({
  candidate,
  isRecommended = true,
  onConfirmClick
}) => {
  const { resource, scores, factors, value, estimatedDistanceKm, missingInformation } = candidate;
  const [showFactorDetails, setShowFactorDetails] = useState(false);

  // Factor Icons for beginners
  const getFactorIcon = (key: string) => {
    switch (key) {
      case "material":
        return <Layers className="w-3.5 h-3.5 text-emerald-700" />;
      case "quantity":
        return <Scale className="w-3.5 h-3.5 text-sky-700" />;
      case "distance":
        return <Navigation className="w-3.5 h-3.5 text-amber-700" />;
      case "availability":
        return <Clock className="w-3.5 h-3.5 text-purple-700" />;
      default:
        return <CheckCircle2 className="w-3.5 h-3.5 text-slate-500" />;
    }
  };

  return (
    <div
      className={`rounded-3xl border transition-all duration-200 overflow-hidden ${
        isRecommended
          ? "border-emerald-600/40 bg-white shadow-xs ring-1 ring-emerald-600/10"
          : "border-zinc-200/80 bg-white shadow-2xs"
      }`}
    >
      {/* Top Banner if Recommended */}
      {isRecommended && (
        <div className="bg-emerald-900 text-white px-5 sm:px-7 py-2.5 flex items-center justify-between text-xs font-medium">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span className="font-semibold tracking-wide">Rekomendasi Bahan Paling Cocok</span>
          </div>
          <span className="text-emerald-200 text-[11px] font-normal">
            Kecocokan Tertinggi ({scores.matchScore}%)
          </span>
        </div>
      )}

      <div className="p-5 sm:p-7 space-y-5">
        {/* Header: Title, Provider, and Prominent Match Score */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-4 border-b border-zinc-100">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
              <span className="font-medium text-emerald-800 uppercase tracking-wide px-2 py-0.5 bg-emerald-50 rounded-md">
                {resource.category}
              </span>
              <span>·</span>
              <span>{resource.qualityGrade || "Grade A"}</span>
              <span>·</span>
              <span>Tersedia: {formatKg(resource.quantityKg)}</span>
            </div>

            <h3 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug">
              {resource.title}
            </h3>

            {/* Provider and Location Details */}
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 mt-2">
              <div className="flex items-center gap-1.5 font-medium text-slate-700">
                <Building2 className="w-3.5 h-3.5 text-slate-400" />
                <span>{resource.providerBusinessName}</span>
              </div>
              <span className="text-zinc-300 hidden sm:inline">·</span>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-700" />
                <span>{resource.location} ({resource.city}) · ±{estimatedDistanceKm} km dari lokasi Anda</span>
              </div>
              <span className="text-zinc-300 hidden sm:inline">·</span>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Siap: {formatDate(resource.availableDate)}</span>
              </div>
            </div>
          </div>

          {/* Clean Match Score Pill */}
          <div className="flex items-center md:flex-col md:items-end justify-between md:justify-start gap-1 bg-emerald-50 px-4 py-2.5 rounded-2xl border border-emerald-100/80 shrink-0">
            <span className="text-[10px] uppercase font-medium text-emerald-800">
              Skor Kecocokan
            </span>
            <span className="text-2xl sm:text-3xl font-semibold text-emerald-950 tracking-tight">
              {scores.matchScore}%
            </span>
          </div>
        </div>

        {/* Clean, Simple Financial Calculation Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-zinc-50/80 border border-zinc-200/70 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2 border-b border-zinc-200/60">
            <div>
              <h4 className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-emerald-700" />
                <span>Rincian Biaya & Penghematan Nyata</span>
              </h4>
              <p className="text-[11px] text-slate-400 font-normal">
                Perhitungan transparan berdasarkan pesanan {formatKg(value.matchedQuantityKg)}
              </p>
            </div>
            <div className="text-xs font-medium text-slate-700 bg-white px-2.5 py-1 rounded-lg border border-zinc-200/60 self-start sm:self-auto">
              Bahan yang Dialihkan: <strong className="font-semibold text-slate-900">{formatKg(value.matchedQuantityKg)}</strong>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
            {/* Box 1: Total Biaya */}
            <div className="p-3 bg-white rounded-xl border border-zinc-200/70">
              <span className="text-[10px] text-slate-400 font-medium block">
                Total Biaya Bahan
              </span>
              <span className="text-base font-semibold text-slate-900 mt-0.5 block">
                {formatIDR(value.indicativeTransactionValue)}
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5 block">
                {formatKg(value.matchedQuantityKg)} × {formatIDR(value.resourcePricePerKg)}
              </span>
            </div>

            {/* Box 2: Penghematan Anda */}
            <div className="p-3 bg-emerald-800 text-white rounded-xl">
              <div className="flex items-center gap-1 text-[10px] text-emerald-200 font-medium">
                <TrendingDown className="w-3 h-3 text-emerald-300" />
                <span>Anda Menghemat</span>
              </div>
              <span className="text-base font-semibold text-white mt-0.5 block">
                {formatIDR(value.estimatedBuyerSaving)}
              </span>
              <span className="text-[10px] text-emerald-200 mt-0.5 block font-normal">
                vs Beli baru di toko
              </span>
            </div>

            {/* Box 3: Fee Jasa */}
            <div className="p-3 bg-white rounded-xl border border-zinc-200/70">
              <span className="text-[10px] text-slate-400 font-medium block">
                Jasa Layanan (5%)
              </span>
              <span className="text-base font-semibold text-slate-800 mt-0.5 block">
                {formatIDR(value.platformFee)}
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5 block">
                Transparan tanpa abonemen
              </span>
            </div>

            {/* Box 4: Penjual Terima */}
            <div className="p-3 bg-white rounded-xl border border-zinc-200/70">
              <span className="text-[10px] text-slate-400 font-medium block">
                Diterima Penjual
              </span>
              <span className="text-base font-semibold text-slate-900 mt-0.5 block">
                {formatIDR(value.supplierRevenue)}
              </span>
              <span className="text-[10px] text-slate-400 mt-0.5 block">
                Setelah potongan fee
              </span>
            </div>
          </div>
        </div>

        {/* Collapsible Factor Breakdown (Keeps it clean and non-overwhelming for regular users) */}
        <div className="border border-zinc-200/70 rounded-2xl p-4 bg-white">
          <button
            type="button"
            onClick={() => setShowFactorDetails(!showFactorDetails)}
            className="w-full flex items-center justify-between text-xs font-semibold text-slate-800 hover:text-emerald-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
              <span>Rincian Penilaian Kecocokan (4 Faktor: Material, Kuantitas, Jarak, Waktu)</span>
            </div>
            <div className="flex items-center gap-1 text-slate-400 font-normal text-[11px]">
              <span>{showFactorDetails ? "Sembunyikan" : "Buka Detail"}</span>
              {showFactorDetails ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </div>
          </button>

          {showFactorDetails && (
            <div className="mt-3 pt-3 border-t border-zinc-100 grid grid-cols-1 sm:grid-cols-2 gap-2.5 animate-fade-in text-xs">
              {factors.map((f) => (
                <div
                  key={f.key}
                  className="p-3 bg-zinc-50/70 rounded-xl border border-zinc-150"
                >
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-1.5 text-slate-700 font-medium">
                      {getFactorIcon(f.key)}
                      <span>{f.label}</span>
                    </div>
                    <span className="font-semibold text-slate-900">{f.score}%</span>
                  </div>

                  <div className="w-full bg-zinc-200/80 h-1.5 rounded-full overflow-hidden mb-1.5">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        f.score >= 80 ? "bg-emerald-600" : f.score >= 50 ? "bg-amber-500" : "bg-zinc-400"
                      }`}
                      style={{ width: `${Math.min(f.score, 100)}%` }}
                    />
                  </div>

                  <p className="text-[11px] text-slate-500 leading-relaxed font-normal">{f.explanation}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Missing Information / Verification Notice if any */}
        {missingInformation.length > 0 && (
          <div className="p-3.5 bg-amber-50/80 border border-amber-200/80 rounded-2xl text-xs flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold text-amber-900">Catatan Sebelum Pengambilan:</span>
              <ul className="list-disc list-inside text-amber-800 mt-1 space-y-0.5 text-[11px] font-normal">
                {missingInformation.map((info, idx) => (
                  <li key={idx}>{info}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Action Button: Clear & Clean */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-zinc-100">
          <p className="text-xs text-slate-500 font-normal">
            Stok akan otomatis dikurangi setelah Anda menyetujui transaksi ini.
          </p>

          <button
            type="button"
            onClick={() => onConfirmClick(candidate)}
            className="w-full sm:w-auto px-6 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-medium rounded-xl shadow-2xs transition-colors flex items-center justify-center gap-2 text-xs active:scale-[0.98] cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Setujui & Buat Pesanan</span>
          </button>
        </div>
      </div>
    </div>
  );
};
