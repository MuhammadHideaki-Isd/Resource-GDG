import React, { useState, useMemo } from "react";
import { Category, Business } from "../../types/business";
import { CreateRequirementInput } from "../../types/requirement";
import { validateRequirementInput } from "../../features/requirements/requirement.service";
import { formatIDR, formatKg } from "../../lib/utils";
import {
  Search,
  Sparkles,
  Layers,
  Coffee,
  Scissors,
  Trees,
  Scale,
  DollarSign,
  MapPin,
  Calendar,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  TrendingDown,
  Info
} from "lucide-react";

interface RequirementFormProps {
  categories: Category[];
  businesses: Business[];
  currentBusinessId: string;
  onSearchMatch: (input: CreateRequirementInput) => void;
  isLoading?: boolean;
  preselectedCategoryId?: number;
}

export const RequirementForm: React.FC<RequirementFormProps> = ({
  categories,
  businesses,
  currentBusinessId,
  onSearchMatch,
  isLoading,
  preselectedCategoryId
}) => {
  const [buyerId, setBuyerId] = useState(currentBusinessId);
  const [categoryId, setCategoryId] = useState<number>(preselectedCategoryId || 1);
  const [quantityNeededKg, setQuantityNeededKg] = useState<string>("300");
  const [maxPricePerKg, setMaxPricePerKg] = useState<string>("650");
  const [location, setLocation] = useState("Jl. Slamet Riyadi No. 128, Jebres");
  const [city, setCity] = useState("Surakarta");
  const [neededDate, setNeededDate] = useState("2026-10-25");
  const [requiredQuality, setRequiredQuality] = useState("Grade A");
  const [notes, setNotes] = useState("Kebutuhan bahan baku briket biomassa pesanan industri.");
  const [showAdvanced, setShowAdvanced] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Real-time dynamic price calculation preview
  const priceCalculation = useMemo(() => {
    const qty = parseFloat(quantityNeededKg) || 0;
    const maxPrice = parseFloat(maxPricePerKg) || 0;

    // Indicative virgin material price reference from catalog (e.g. virgin wood dust is ~Rp650-800/kg)
    const virginPriceRef = maxPrice > 0 ? maxPrice : 700;
    // Estimated circular price from local suppliers (~20-30% cheaper, typical avg ~Rp500)
    const circularPriceEstimate = Math.min(maxPrice, 500);

    const estimatedTotal = qty * circularPriceEstimate;
    const maxBudgetTotal = qty * maxPrice;
    const estimatedSavings = Math.max(0, (virginPriceRef - circularPriceEstimate) * qty);
    const estimatedFee = estimatedTotal * 0.05;

    return {
      qty,
      circularPriceEstimate,
      estimatedTotal,
      maxBudgetTotal,
      estimatedSavings,
      estimatedFee
    };
  }, [quantityNeededKg, maxPricePerKg]);

  const handleApplyPreset = (catId: number, qty: string, maxPrice: string, noteText: string) => {
    setCategoryId(catId);
    setQuantityNeededKg(qty);
    setMaxPricePerKg(maxPrice);
    setNotes(noteText);
  };

  const getCategoryIcon = (catId: number) => {
    switch (catId) {
      case 1:
        return <Layers className="w-5 h-5 text-amber-700" />;
      case 2:
        return <Coffee className="w-5 h-5 text-stone-700" />;
      case 3:
        return <Scissors className="w-5 h-5 text-indigo-700" />;
      case 4:
        return <Trees className="w-5 h-5 text-emerald-700" />;
      default:
        return <Layers className="w-5 h-5 text-zinc-700" />;
    }
  };

  const getCategorySubtitle = (catId: number) => {
    switch (catId) {
      case 1:
        return "Serbuk gergaji mebel kayu jati";
      case 2:
        return "Ampas kopi seduh dari roastery / kafe";
      case 3:
        return "Sisa kain perca konveksi pakaian";
      case 4:
        return "Balok potongan kayu workshop mebel";
      default:
        return "Material sisa daur ulang";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const inputData: CreateRequirementInput = {
      buyerId,
      categoryId: Number(categoryId),
      quantityNeededKg: parseFloat(quantityNeededKg) || 0,
      maxPricePerKg: parseFloat(maxPricePerKg) || 0,
      destination: location,
      location: location.trim(),
      city: city.trim(),
      neededDate,
      requiredQuality,
      requiredSpecifications: ["Kadar air rendah", "Bebas kontaminan paku"],
      notes: notes.trim()
    };

    const validation = validateRequirementInput(inputData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    onSearchMatch(inputData);
  };

  return (
    <div className="bg-white rounded-3xl border border-zinc-200/80 shadow-2xs p-5 sm:p-7 space-y-6">
      {/* Friendly Header with 1-Click Quick Fill */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-zinc-100">
        <div>
          <h2 className="text-base font-semibold text-slate-900 tracking-tight">
            Formulir Kebutuhan Bahan (Cari Jodoh)
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Cukup 2 langkah mudah: tentukan jenis bahan & berapa banyak yang Anda butuhkan.
          </p>
        </div>

        {/* 1-Click Preset Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 self-start lg:self-auto bg-zinc-50 p-1.5 rounded-xl border border-zinc-200/60">
          <span className="text-[11px] text-slate-400 font-medium px-1.5">Contoh Cepat:</span>
          <button
            type="button"
            onClick={() => handleApplyPreset(1, "300", "650", "Bahan baku briket serbuk kayu ramah lingkungan - 300 kg")}
            className="px-2.5 py-1 bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-900 text-xs rounded-lg transition-colors font-medium shadow-2xs cursor-pointer flex items-center gap-1.5"
          >
            <Layers className="w-3 h-3 text-amber-700" />
            <span>Serbuk Kayu 300 kg</span>
          </button>

          <button
            type="button"
            onClick={() => handleApplyPreset(2, "50", "3000", "Media tanam pot biodegradable komposit ampas kopi")}
            className="px-2.5 py-1 bg-white hover:bg-emerald-50 text-slate-700 hover:text-emerald-900 text-xs rounded-lg transition-colors font-medium shadow-2xs cursor-pointer flex items-center gap-1.5"
          >
            <Coffee className="w-3 h-3 text-stone-700" />
            <span>Ampas Kopi 50 kg</span>
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-xs">
        {/* LANGKAH 1: PILIH JENIS MATERIAL (Big Clean Visual Cards) */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-800 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-semibold flex items-center justify-center">
              1
            </span>
            <span>Pilih Jenis Bahan yang Sedang Anda Cari:</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {categories.map((c) => {
              const isSelected = categoryId === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategoryId(c.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all duration-150 cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? "border-emerald-700 bg-emerald-50/50 shadow-2xs ring-1 ring-emerald-700/20"
                      : "border-zinc-200/80 bg-white hover:border-zinc-300 hover:bg-zinc-50/50"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="w-8 h-8 rounded-xl bg-white border border-zinc-200/60 shadow-2xs flex items-center justify-center">
                      {getCategoryIcon(c.id)}
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    )}
                  </div>
                  <div>
                    <div className="font-semibold text-slate-900 text-xs">{c.name}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5 font-normal leading-tight">
                      {getCategorySubtitle(c.id)}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* LANGKAH 2: KUANTITAS & HARGA MAKSIMAL */}
        <div className="space-y-2">
          <label className="text-xs font-semibold text-slate-800 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-semibold flex items-center justify-center">
              2
            </span>
            <span>Tentukan Jumlah Kebutuhan & Anggaran:</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Input Kuantitas */}
            <div className="p-3.5 bg-zinc-50/70 rounded-2xl border border-zinc-200/70">
              <label className="font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-slate-400" />
                <span>Jumlah yang Dibutuhkan (kg) *</span>
              </label>
              <div className="relative mt-1">
                <input
                  type="number"
                  min="1"
                  value={quantityNeededKg}
                  onChange={(e) => setQuantityNeededKg(e.target.value)}
                  placeholder="300"
                  className={`w-full px-3.5 py-2 rounded-xl border bg-white text-slate-900 text-xs font-medium focus:outline-none focus:ring-1 ${
                    errors.quantityNeededKg ? "border-rose-400 focus:ring-rose-200" : "border-zinc-200 focus:ring-emerald-700"
                  }`}
                />
                <span className="absolute right-3.5 top-2 text-slate-400 text-xs font-medium">kg</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Contoh: 300 kg untuk 1 batch produksi</p>
              {errors.quantityNeededKg && <p className="text-rose-600 mt-1">{errors.quantityNeededKg}</p>}
            </div>

            {/* Input Harga Maksimal */}
            <div className="p-3.5 bg-zinc-50/70 rounded-2xl border border-zinc-200/70">
              <label className="font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                <span>Batas Anggaran Maksimal (Rp/kg) *</span>
              </label>
              <div className="relative mt-1">
                <input
                  type="number"
                  min="0"
                  step="50"
                  value={maxPricePerKg}
                  onChange={(e) => setMaxPricePerKg(e.target.value)}
                  placeholder="650"
                  className={`w-full px-3.5 py-2 rounded-xl border bg-white text-slate-900 text-xs font-medium focus:outline-none focus:ring-1 ${
                    errors.maxPricePerKg ? "border-rose-400 focus:ring-rose-200" : "border-zinc-200 focus:ring-emerald-700"
                  }`}
                />
                <span className="absolute right-3.5 top-2 text-slate-400 text-xs font-medium">/ kg</span>
              </div>
              <p className="text-[11px] text-slate-400 mt-1">Harga virgin/toko biasa berkisar Rp 650 - 750/kg</p>
              {errors.maxPricePerKg && <p className="text-rose-600 mt-1">{errors.maxPricePerKg}</p>}
            </div>
          </div>

          {/* REAL-TIME DYNAMIC PRICE CALCULATION PREVIEW */}
          {priceCalculation.qty > 0 && (
            <div className="p-3.5 bg-emerald-50/70 border border-emerald-200/70 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs animate-fade-in">
              <div className="space-y-0.5">
                <div className="flex items-center gap-1.5 font-medium text-emerald-950">
                  <TrendingDown className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Kalkulasi Otomatis Biaya & Penghematan:</span>
                </div>
                <p className="text-[11px] text-emerald-800">
                  Untuk <strong>{formatKg(priceCalculation.qty)}</strong> bahan sisa @ ~{formatIDR(priceCalculation.circularPriceEstimate)}/kg:
                </p>
              </div>

              <div className="flex items-center gap-4 self-start sm:self-auto bg-white/80 px-3.5 py-1.5 rounded-xl border border-emerald-200/60 shadow-2xs">
                <div>
                  <span className="text-[10px] text-slate-400 block font-normal">Estimasi Biaya</span>
                  <span className="text-xs font-semibold text-slate-900">
                    {formatIDR(priceCalculation.estimatedTotal)}
                  </span>
                </div>

                <div className="w-px h-6 bg-zinc-200" />

                <div>
                  <span className="text-[10px] text-emerald-700 block font-normal">Hemat Hingga</span>
                  <span className="text-xs font-semibold text-emerald-800">
                    {formatIDR(priceCalculation.estimatedSavings)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* LOKASI DASAR (Simple City Picker) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="font-medium text-slate-700 mb-1 flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              <span>Kota Anda (Solo Raya) *</span>
            </label>
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 bg-white text-slate-800 text-xs cursor-pointer focus:ring-1 focus:ring-emerald-700 focus:outline-none"
            >
              <option value="Surakarta">Surakarta</option>
              <option value="Sukoharjo">Sukoharjo</option>
              <option value="Karanganyar">Karanganyar</option>
              <option value="Boyolali">Boyolali</option>
              <option value="Klaten">Klaten</option>
            </select>
          </div>

          <div>
            <label className="font-medium text-slate-700 mb-1 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-slate-400" />
              <span>Usaha / Usaha Pembeli (Buyer)</span>
            </label>
            <select
              value={buyerId}
              onChange={(e) => setBuyerId(e.target.value)}
              className="w-full px-3.5 py-2 rounded-xl border border-zinc-200 bg-white text-slate-800 text-xs focus:outline-none focus:ring-1 focus:ring-emerald-700 cursor-pointer"
            >
              {businesses.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} ({b.businessType} - {b.city})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* OPSIONAL: PENGATURAN TAMBAHAN (Collapsible so non-tech users don't get intimidated) */}
        <div className="pt-1">
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="text-xs font-medium text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer transition-colors"
          >
            <span>Pengaturan Tambahan (Alamat lengkap, tanggal, mutu)</span>
            {showAdvanced ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>

          {showAdvanced && (
            <div className="mt-3 p-4 bg-zinc-50/70 rounded-2xl border border-zinc-150 grid grid-cols-1 sm:grid-cols-2 gap-3 animate-fade-in">
              <div>
                <label className="font-medium text-slate-700 mb-1 block">Alamat Titik Bongkar / Workshop</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Workshop EcoForm, Jebres"
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-slate-800 text-xs"
                />
              </div>

              <div>
                <label className="font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>Dibutuhkan Paling Lambat</span>
                </label>
                <input
                  type="date"
                  value={neededDate}
                  onChange={(e) => setNeededDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-slate-800 text-xs cursor-pointer"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="font-medium text-slate-700 mb-1 block">Catatan Tambahan Spesifikasi</label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: kadar air rendah, bebas kontaminan paku..."
                  className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-slate-800 text-xs"
                />
              </div>
            </div>
          )}
        </div>

        {/* ACTION BUTTON */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-zinc-100">
          <div className="text-xs text-slate-400 font-normal">
            Sistem kami akan mencocokkan stok terdekat & harga paling hemat secara real-time.
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full sm:w-auto px-6 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white font-medium rounded-xl shadow-2xs transition-colors flex items-center justify-center gap-2 active:scale-[0.98] cursor-pointer text-xs disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>
              {isLoading ? "Sedang Mencocokkan Stok..." : "Cari Jodoh Bahan Terbaik (Smart Match)"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
};
