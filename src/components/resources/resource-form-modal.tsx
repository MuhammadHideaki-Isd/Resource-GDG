import React, { useState } from "react";
import { CreateResourceInput, EvidenceStatus } from "../../types/resource";
import { Category, Business } from "../../types/business";
import { validateResourceInput } from "../../features/resources/resource.service";
import {
  X,
  Plus,
  Building2,
  Layers,
  Scale,
  DollarSign,
  MapPin,
  Calendar,
  ShieldCheck,
  FileText,
  CheckCircle2
} from "lucide-react";

interface ResourceFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  businesses: Business[];
  currentBusinessId: string;
  onSave: (input: CreateResourceInput) => void;
}

export const ResourceFormModal: React.FC<ResourceFormModalProps> = ({
  isOpen,
  onClose,
  categories,
  businesses,
  currentBusinessId,
  onSave
}) => {
  const [providerId, setProviderId] = useState(currentBusinessId);
  const [categoryId, setCategoryId] = useState<number>(categories[0]?.id || 1);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [quantityKg, setQuantityKg] = useState<string>("500");
  const [indicativePricePerKg, setIndicativePricePerKg] = useState<string>("500");
  const [location, setLocation] = useState("Kawasan Industri Mebel, Gatak");
  const [city, setCity] = useState("Sukoharjo");
  const [availableDate, setAvailableDate] = useState("2026-10-24");
  const [qualityGrade, setQualityGrade] = useState("Grade A");

  const [conditionStatus, setConditionStatus] = useState<EvidenceStatus>("document_available");
  const [qualityStatus, setQualityStatus] = useState<EvidenceStatus>("reported");
  const [documentStatus, setDocumentStatus] = useState<EvidenceStatus>("reported");

  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const inputData: CreateResourceInput = {
      providerId,
      categoryId: Number(categoryId),
      title: title.trim(),
      description: description.trim(),
      quantityKg: parseFloat(quantityKg) || 0,
      indicativePricePerKg: parseFloat(indicativePricePerKg) || 0,
      location: location.trim(),
      city: city.trim(),
      availableDate,
      qualityGrade,
      conditionStatus,
      qualityStatus,
      documentStatus
    };

    const validation = validateResourceInput(inputData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    onSave(inputData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/40 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl border border-zinc-200/80 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-6 py-4 border-b border-zinc-100 flex items-center justify-between bg-zinc-50/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
              <Plus className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-semibold text-slate-900">Pasang Material Sisa / By-Product</h2>
              <p className="text-[11px] text-slate-400">
                Isi data bahan agar dapat dibeli oleh UMKM pengolah sekitar
              </p>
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          {/* Provider Select */}
          <div>
            <label className="font-medium text-slate-700 mb-1 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-slate-400" />
              <span>Bengkel / Workshop Anda (Penyedia)</span>
            </label>
            <select
              value={providerId}
              onChange={(e) => setProviderId(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-700 text-xs cursor-pointer"
            >
              {businesses.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} ({b.businessType} - {b.city})
                </option>
              ))}
            </select>
          </div>

          {/* Category & Title */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-slate-400" />
                <span>Kategori Bahan *</span>
              </label>
              <select
                value={categoryId}
                onChange={(e) => {
                  const id = Number(e.target.value);
                  setCategoryId(id);
                  const cat = categories.find((c) => c.id === id);
                  if (cat && !title) {
                    setTitle(`${cat.name} Kering Produksi`);
                  }
                }}
                className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-slate-800 text-xs cursor-pointer"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-slate-400" />
                <span>Nama / Judul Material *</span>
              </label>
              <input
                type="text"
                placeholder="Contoh: Serbuk Kayu Jati Kering Mebel"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`w-full px-3 py-2 rounded-xl border bg-white text-slate-800 focus:outline-none focus:ring-1 text-xs ${
                  errors.title ? "border-rose-400" : "border-zinc-200 focus:ring-emerald-700"
                }`}
              />
              {errors.title && <p className="text-rose-600 mt-1">{errors.title}</p>}
            </div>
          </div>

          {/* Quantity & Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-slate-400" />
                <span>Jumlah Stok Siap Angkut (kg) *</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="1"
                  step="1"
                  placeholder="500"
                  value={quantityKg}
                  onChange={(e) => setQuantityKg(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl border bg-white text-slate-800 text-xs ${
                    errors.quantityKg ? "border-rose-400" : "border-zinc-200"
                  }`}
                />
                <span className="absolute right-3.5 top-2 text-slate-400 font-normal">kg</span>
              </div>
              {errors.quantityKg && <p className="text-rose-600 mt-1">{errors.quantityKg}</p>}
            </div>

            <div>
              <label className="font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                <span>Harga Harapan (Rp / kg) *</span>
              </label>
              <div className="relative">
                <input
                  type="number"
                  min="0"
                  step="50"
                  placeholder="500"
                  value={indicativePricePerKg}
                  onChange={(e) => setIndicativePricePerKg(e.target.value)}
                  className={`w-full px-3 py-2 rounded-xl border bg-white text-slate-800 text-xs ${
                    errors.indicativePricePerKg ? "border-rose-400" : "border-zinc-200"
                  }`}
                />
                <span className="absolute right-3.5 top-2 text-slate-400 font-normal">/kg</span>
              </div>
              {errors.indicativePricePerKg && <p className="text-rose-600 mt-1">{errors.indicativePricePerKg}</p>}
            </div>
          </div>

          {/* Location & City & Date */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>Kota *</span>
              </label>
              <select
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-slate-800 text-xs cursor-pointer"
              >
                <option value="Sukoharjo">Sukoharjo</option>
                <option value="Surakarta">Surakarta</option>
                <option value="Karanganyar">Karanganyar</option>
                <option value="Boyolali">Boyolali</option>
                <option value="Klaten">Klaten</option>
              </select>
            </div>

            <div>
              <label className="font-medium text-slate-700 mb-1">Alamat Lokasi *</label>
              <input
                type="text"
                placeholder="Gatak, Sukoharjo"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-slate-800 text-xs"
              />
            </div>

            <div>
              <label className="font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-400" />
                <span>Tanggal Tersedia *</span>
              </label>
              <input
                type="date"
                value={availableDate}
                onChange={(e) => setAvailableDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-slate-800 text-xs cursor-pointer"
              />
            </div>
          </div>

          {/* Grade & Description */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="font-medium text-slate-700 mb-1">Tingkat Mutu</label>
              <select
                value={qualityGrade}
                onChange={(e) => setQualityGrade(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-slate-800 text-xs cursor-pointer"
              >
                <option value="Grade A">Grade A (Bersih, Kering)</option>
                <option value="Grade B">Grade B (Perlu Sortir Ringan)</option>
                <option value="Grade C">Grade C (Campuran)</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="font-medium text-slate-700 mb-1">Catatan Kondisi</label>
              <input
                type="text"
                placeholder="Contoh: Dikemas dalam karung 25kg, tidak kena air"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-zinc-200 bg-white text-slate-800 text-xs"
              />
            </div>
          </div>

          {/* Modal Footer */}
          <div className="pt-3 border-t border-zinc-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-zinc-200 text-slate-600 font-medium rounded-xl hover:bg-zinc-50 transition-colors cursor-pointer text-xs"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-emerald-800 text-white font-medium rounded-xl hover:bg-emerald-900 shadow-2xs transition-all flex items-center gap-1.5 cursor-pointer text-xs"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Simpan & Pasang</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
