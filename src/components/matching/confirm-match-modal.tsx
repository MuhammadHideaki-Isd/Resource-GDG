import React from "react";
import { MatchCandidate } from "../../types/matching";
import { formatIDR, formatKg } from "../../lib/utils";
import { X, Check, ShieldCheck, PackageCheck } from "lucide-react";

interface ConfirmMatchModalProps {
  isOpen: boolean;
  onClose: () => void;
  candidate: MatchCandidate | null;
  onConfirm: (candidate: MatchCandidate) => void;
  isProcessing?: boolean;
}

export const ConfirmMatchModal: React.FC<ConfirmMatchModalProps> = ({
  isOpen,
  onClose,
  candidate,
  onConfirm,
  isProcessing
}) => {
  if (!isOpen || !candidate) return null;

  const { resource, requirement, value } = candidate;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-zinc-200/80 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-5 py-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/70">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
              <PackageCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Konfirmasi Kesepakatan Bahan</h2>
              <p className="text-[11px] text-slate-400">Pemesanan resmi langsung ke pihak penjual</p>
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

        {/* Content */}
        <div className="p-5 space-y-3.5 text-xs">
          <p className="text-slate-500 leading-relaxed font-normal">
            Anda akan memesan material sisa berikut. Tindakan ini akan mengunci stok penjual dan mencatat transaksi resmi.
          </p>

          {/* Supplier & Buyer Involved */}
          <div className="p-3 bg-zinc-50/70 rounded-2xl border border-zinc-150 space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Penjual:</span>
              <span className="font-medium text-slate-800">{resource.providerBusinessName}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Pembeli:</span>
              <span className="font-medium text-slate-800">{requirement.buyerBusinessName}</span>
            </div>
          </div>

          {/* Deal Summary Box */}
          <div className="border border-zinc-150 rounded-2xl overflow-hidden">
            <div className="bg-zinc-50 px-3.5 py-2 font-medium text-slate-700 text-xs border-b border-zinc-150 flex items-center justify-between">
              <span>Ringkasan Pesanan</span>
              <span className="text-emerald-800">{resource.category}</span>
            </div>

            <div className="divide-y divide-zinc-100 p-3 space-y-2 text-xs">
              <div className="flex justify-between items-center pt-1">
                <span className="text-slate-500">Nama Bahan</span>
                <span className="font-medium text-slate-800">{resource.title}</span>
              </div>
              <div className="flex justify-between items-center pt-1.5">
                <span className="text-slate-500">Kuantitas</span>
                <span className="font-semibold text-slate-900">{formatKg(value.matchedQuantityKg)}</span>
              </div>
              <div className="flex justify-between items-center pt-1.5">
                <span className="text-slate-500">Harga Satuan</span>
                <span className="font-medium text-slate-800">{formatIDR(value.resourcePricePerKg)} / kg</span>
              </div>
              <div className="flex justify-between items-center pt-1.5">
                <span className="text-slate-500 font-medium">Total Nilai</span>
                <span className="text-sm font-semibold text-slate-900">{formatIDR(value.indicativeTransactionValue)}</span>
              </div>
              <div className="flex justify-between items-center pt-1.5 text-[11px] text-emerald-800 font-medium bg-emerald-50/60 p-1.5 rounded-lg">
                <span>Estimasi Penghematan</span>
                <span>{formatIDR(value.estimatedBuyerSaving)}</span>
              </div>
            </div>
          </div>

          {/* Double Booking Assurance */}
          <div className="p-3 bg-emerald-50/60 border border-emerald-100 rounded-2xl flex items-start gap-2 text-slate-600">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
            <p className="text-[11px] leading-relaxed font-normal">
              Stok langsung diamankan untuk Anda sehingga tidak dapat diambil oleh pembeli lain.
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-5 py-3.5 bg-zinc-50/80 border-t border-zinc-100 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isProcessing}
            className="px-3.5 py-2 border border-zinc-200 text-slate-600 font-medium rounded-xl hover:bg-zinc-100 transition-colors text-xs cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={() => onConfirm(candidate)}
            disabled={isProcessing}
            className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white font-medium rounded-xl shadow-2xs transition-colors flex items-center gap-1.5 text-xs disabled:opacity-50 cursor-pointer"
          >
            {isProcessing ? (
              <span>Memproses...</span>
            ) : (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Konfirmasi Pesanan</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
