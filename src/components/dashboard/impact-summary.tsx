import React from "react";
import { Transaction, ImpactMetrics } from "../../types/transaction";
import { formatIDR, formatKg, formatDate } from "../../lib/utils";
import {
  Scale,
  DollarSign,
  Leaf,
  CheckCircle2,
  Clock,
  Sparkles,
  TrendingDown,
  Building2,
  ArrowRight
} from "lucide-react";

interface ImpactSummaryProps {
  metrics: ImpactMetrics;
  transactions: Transaction[];
  onNavigateToMatching: () => void;
}

export const ImpactSummary: React.FC<ImpactSummaryProps> = ({
  metrics,
  transactions,
  onNavigateToMatching
}) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* 3 Peaceful, Clear Highlight Cards (No Data Overload) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Card 1: Bahan Teralihkan */}
        <div className="p-5 sm:p-6 bg-white border border-zinc-200/80 rounded-3xl shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Bahan Dialihkan
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
              <Scale className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            {formatKg(metrics.totalResourcesMatchedKg)}
          </div>
          <p className="text-xs text-slate-500 leading-relaxed font-normal">
            Sisa material yang berhasil diserap kembali oleh UMKM alih-alih dibakar atau dibuang ke TPA.
          </p>
        </div>

        {/* Card 2: Penghematan Belanja */}
        <div className="p-5 sm:p-6 bg-white border border-zinc-200/80 rounded-3xl shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Penghematan UMKM
            </span>
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
              <DollarSign className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-semibold text-emerald-800 tracking-tight">
            {formatIDR(metrics.estimatedBuyerSavingsIdr)}
          </div>
          <p className="text-xs text-slate-500 leading-relaxed font-normal">
            Total biaya produksi yang berhasil dihemat pembeli dibanding belanja bahan perawan toko.
          </p>
        </div>

        {/* Card 3: Transaksi Sirkular */}
        <div className="p-5 sm:p-6 bg-white border border-zinc-200/80 rounded-3xl shadow-2xs space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 uppercase tracking-wide">
              Transaksi Terkonfirmasi
            </span>
            <div className="w-8 h-8 rounded-xl bg-zinc-100 text-slate-700 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl sm:text-3xl font-semibold text-slate-900 tracking-tight">
            {metrics.totalTransactions} <span className="text-base font-normal text-slate-500">kesepakatan</span>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed font-normal">
            Pertukaran bahan sirkular yang telah diverifikasi dan disepakati kedua belah pihak.
          </p>
        </div>
      </div>

      {/* Secondary Clean Summary: Fee 5% & Reduksi Karbon */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 sm:p-5 bg-zinc-50/80 rounded-2xl border border-zinc-200/70 text-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-slate-800">Model Bisnis: Jasa Layanan 5%</span>
            <span className="font-semibold text-emerald-800">{formatIDR(metrics.platformRevenueIdr)}</span>
          </div>
          <p className="text-slate-500 leading-relaxed font-normal">
            ReSource mengambil fee 5% hanya jika transaksi berhasil. Tidak ada biaya langganan bulanan atau biaya pendaftaran bagi UMKM.
          </p>
        </div>

        <div className="p-4 sm:p-5 bg-emerald-950 text-white rounded-2xl border border-emerald-900 text-xs space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-emerald-100 flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5 text-emerald-400" />
              <span>Dampak Lingkungan (CO₂ Dihindari)</span>
            </span>
            <span className="font-semibold text-emerald-300">±{formatKg(metrics.co2ReductionEstimateKg || 0)} CO₂e</span>
          </div>
          <p className="text-emerald-200/80 leading-relaxed font-normal">
            Estimasi emisi karbon yang berhasil dicegah dari pembakaran sampah dan timbunan organik di Solo Raya.
          </p>
        </div>
      </div>

      {/* Transaction History & Audit Trail: Clean Minimalist Table */}
      <div className="bg-white rounded-3xl border border-zinc-200/80 shadow-2xs overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-zinc-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-semibold text-slate-900">Riwayat Transaksi Sirkular</h3>
            <p className="text-xs text-slate-500 font-normal">
              Daftar pertukaran bahan sisa yang telah disepakati antara penjual dan pembeli.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-600 bg-zinc-100 px-3 py-1 rounded-full self-start sm:self-auto">
            {transactions.length} Transaksi Tercatat
          </span>
        </div>

        {transactions.length === 0 ? (
          <div className="p-8 text-center">
            <div className="w-10 h-10 bg-zinc-100 rounded-xl flex items-center justify-center mx-auto mb-2.5 text-zinc-400">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="text-sm font-semibold text-slate-800 mb-1">Belum Ada Transaksi</h4>
            <p className="text-xs text-slate-400 max-w-sm mx-auto mb-3 font-normal">
              Coba lakukan pencarian bahan di menu "Cari Jodoh Bahan" untuk melihat transaksi pertama tercatat di sini.
            </p>
            <button
              type="button"
              onClick={onNavigateToMatching}
              className="px-4 py-2 bg-emerald-800 text-white rounded-xl text-xs font-medium hover:bg-emerald-900 transition-colors inline-flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Cari Bahan Sekarang</span>
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-zinc-50/80 text-[10px] uppercase tracking-wider text-slate-400 border-b border-zinc-150">
                <tr>
                  <th className="px-5 sm:px-6 py-3 font-medium">No. Transaksi</th>
                  <th className="px-5 sm:px-6 py-3 font-medium">Bahan</th>
                  <th className="px-5 sm:px-6 py-3 font-medium">Penjual → Pembeli</th>
                  <th className="px-5 sm:px-6 py-3 font-medium text-right">Jumlah</th>
                  <th className="px-5 sm:px-6 py-3 font-medium text-right">Nilai Total</th>
                  <th className="px-5 sm:px-6 py-3 font-medium text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100 font-normal">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-zinc-50/50 transition-colors">
                    <td className="px-5 sm:px-6 py-3.5">
                      <div className="font-mono text-slate-700 text-xs font-medium">{tx.id}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">{formatDate(tx.transactionTime)}</div>
                    </td>

                    <td className="px-5 sm:px-6 py-3.5">
                      <div className="font-semibold text-slate-900">{tx.resourceTitle}</div>
                      <div className="text-[10px] text-emerald-800 font-medium">{tx.categoryName}</div>
                    </td>

                    <td className="px-5 sm:px-6 py-3.5">
                      <div className="text-slate-800 font-medium">{tx.providerName}</div>
                      <div className="text-[10px] text-slate-400">ke {tx.buyerName}</div>
                    </td>

                    <td className="px-5 sm:px-6 py-3.5 text-right font-semibold text-slate-900">
                      {formatKg(tx.quantityKg)}
                    </td>

                    <td className="px-5 sm:px-6 py-3.5 text-right font-semibold text-emerald-800">
                      {formatIDR(tx.transactionValue)}
                    </td>

                    <td className="px-5 sm:px-6 py-3.5 text-center">
                      <span className="inline-flex items-center gap-1 font-medium text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full text-[11px]">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Selesai</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
