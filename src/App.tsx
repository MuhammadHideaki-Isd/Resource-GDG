/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  loadStoredData,
  saveStoredData,
  resetStoredData,
  StorageData
} from "./lib/data/demo-data";
import { Resource, CreateResourceInput } from "./types/resource";
import { BuyerRequirement, CreateRequirementInput } from "./types/requirement";
import { MatchCandidate, MatchResponse } from "./types/matching";
import { Transaction } from "./types/transaction";
import { AppHeader, NavView } from "./components/layout/app-header";
import { AppFooter } from "./components/layout/footer";
import { ResourceCard } from "./components/resources/resource-card";
import { ResourceFormModal } from "./components/resources/resource-form-modal";
import { RequirementForm } from "./components/matching/requirement-form";
import { MatchCard } from "./components/matching/match-card";
import { ConfirmMatchModal } from "./components/matching/confirm-match-modal";
import { ImpactSummary } from "./components/dashboard/impact-summary";
import { CircularFlow } from "./components/dashboard/circular-flow";
import { PitchModal } from "./components/dashboard/pitch-modal";
import { GuideModal } from "./components/shared/guide-modal";
import { createResourceObject } from "./features/resources/resource.service";
import { createRequirementObject } from "./features/requirements/requirement.service";
import { runMatching } from "./features/matching/matching.service";
import { processConfirmMatch } from "./features/transactions/transaction.service";
import { calculateImpact } from "./features/dashboard/dashboard.service";
import { formatIDR, formatKg } from "./lib/utils";
import {
  Recycle,
  Plus,
  Search,
  Sparkles,
  ArrowRight,
  Layers,
  Leaf,
  Coffee,
  Scissors,
  Trees,
  CheckCircle2,
  AlertCircle,
  PackagePlus,
  Compass,
  ArrowUpRight,
  Scale
} from "lucide-react";

export default function App() {
  // Global Data Store
  const [data, setData] = useState<StorageData>(() => loadStoredData());

  // Navigation State
  const [activeView, setActiveView] = useState<NavView>("overview");

  // Filtering & Search in Resource Catalog
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<number | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  // Modals & Drawers
  const [isResourceModalOpen, setIsResourceModalOpen] = useState(false);
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);
  const [isPitchModalOpen, setIsPitchModalOpen] = useState(false);
  const [isGuideModalOpen, setIsGuideModalOpen] = useState(false);
  const [selectedCandidateToConfirm, setSelectedCandidateToConfirm] = useState<MatchCandidate | null>(null);

  // Matching Engine State
  const [activeRequirement, setActiveRequirement] = useState<BuyerRequirement | null>(() => data.demands[0] || null);
  const [matchingResult, setMatchingResult] = useState<MatchResponse | null>(null);
  const [isMatchingLoading, setIsMatchingLoading] = useState(false);
  const [preselectedCategoryIdForMatch, setPreselectedCategoryIdForMatch] = useState<number | undefined>(undefined);

  // Feedback Notification Toast
  const [toast, setToast] = useState<{ message: string; type: "success" | "info" | "error" } | null>(null);

  // Save to localStorage when state changes
  useEffect(() => {
    saveStoredData(data);
  }, [data]);

  const showToast = (message: string, type: "success" | "info" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4500);
  };

  // Run initial match for default requirement if not yet generated
  useEffect(() => {
    if (activeRequirement && !matchingResult) {
      const res = runMatching(activeRequirement, data.resources);
      setMatchingResult(res);
    }
  }, [data.resources]);

  // Derived Impact Metrics
  const impactMetrics = calculateImpact(data.transactions);

  // Handle Switch Active Business (Supplier vs Buyer simulation)
  const handleSwitchBusiness = (businessId: string) => {
    setData((prev) => ({
      ...prev,
      currentBusinessId: businessId
    }));
    const biz = data.businesses.find((b) => b.id === businessId);
    showToast(`Aktif sebagai: ${biz?.name} (${biz?.businessType})`, "info");
  };

  // Reset demo data
  const handleResetData = () => {
    const initial = resetStoredData();
    setData(initial);
    setActiveRequirement(initial.demands[0]);
    const res = runMatching(initial.demands[0], initial.resources);
    setMatchingResult(res);
    showToast("Data demo berhasil direset ke status awal.", "info");
  };

  // Create new Resource
  const handleCreateResource = (input: CreateResourceInput) => {
    const category = data.categories.find((c) => c.id === input.categoryId);
    const provider = data.businesses.find((b) => b.id === input.providerId);

    const newResource = createResourceObject(
      input,
      category?.name || "Material",
      provider?.name || "Supplier"
    );

    setData((prev) => ({
      ...prev,
      resources: [newResource, ...prev.resources]
    }));

    showToast(`Bahan sisa "${newResource.title}" berhasil dipasang di katalog!`, "success");
    setActiveView("resources");
  };

  // Run Smart Matching Engine from form
  const handleSearchMatch = (input: CreateRequirementInput) => {
    setIsMatchingLoading(true);

    const category = data.categories.find((c) => c.id === input.categoryId);
    const buyer = data.businesses.find((b) => b.id === input.buyerId);

    const newDemand = createRequirementObject(
      input,
      category?.name || "Material",
      buyer?.name || "Buyer"
    );

    // Save demand
    setData((prev) => ({
      ...prev,
      demands: [newDemand, ...prev.demands]
    }));

    setActiveRequirement(newDemand);

    // Simulate 350ms engine processing for pleasant feedback
    setTimeout(() => {
      const matchResult = runMatching(newDemand, data.resources);
      setMatchingResult(matchResult);
      setIsMatchingLoading(false);

      if (matchResult.recommendedMatch) {
        showToast(
          `Jodoh bahan ditemukan! Tingkat kecocokan ${matchResult.recommendedMatch.scores.matchScore}%.`,
          "success"
        );
      } else {
        showToast("Belum ada bahan yang cocok untuk kriteria saat ini.", "info");
      }
    }, 350);
  };

  // Open Confirm Dialog
  const handleOpenConfirmModal = (candidate: MatchCandidate) => {
    setSelectedCandidateToConfirm(candidate);
    setIsConfirmModalOpen(true);
  };

  // Execute Confirmation of Match
  const handleConfirmMatch = (candidate: MatchCandidate) => {
    const result = processConfirmMatch({
      candidate,
      existingTransactions: data.transactions,
      allResources: data.resources,
      allDemands: data.demands
    });

    if (!result.success || !result.transaction) {
      showToast(result.error || "Gagal mengonfirmasi transaksi", "error");
      return;
    }

    const { transaction, updatedResource, updatedRequirement } = result;

    setData((prev) => {
      const newResources = prev.resources.map((r) =>
        r.id === updatedResource?.id ? updatedResource : r
      );
      const newDemands = prev.demands.map((d) =>
        d.id === updatedRequirement?.id ? updatedRequirement : d
      );
      return {
        ...prev,
        resources: newResources,
        demands: newDemands,
        transactions: [transaction, ...prev.transactions]
      };
    });

    setIsConfirmModalOpen(false);
    setSelectedCandidateToConfirm(null);

    // Re-run matching for current requirement to reflect updated inventory
    if (activeRequirement) {
      const updatedMatch = runMatching(activeRequirement, data.resources.map((r) =>
        r.id === updatedResource?.id ? updatedResource! : r
      ));
      setMatchingResult(updatedMatch);
    }

    showToast(
      `Transaksi Berhasil! ${formatKg(transaction.quantityKg)} material resmi dialihkan ke siklus produksi.`,
      "success"
    );

    // Navigate to impact view to show real-time realization
    setTimeout(() => {
      setActiveView("impact");
    }, 800);
  };

  // Trigger the Golden Demo Path (PRD Demo scenario: Workshop Furnitur -> 500kg Serbuk Kayu -> EcoForm 300kg need -> Match -> Confirm)
  const handleRunGoldenDemo = () => {
    const dem = data.demands.find((d) => d.id === "dem-01") || data.demands[0];
    if (dem) {
      setActiveRequirement(dem);
      setPreselectedCategoryIdForMatch(dem.categoryId);
      const res = runMatching(dem, data.resources);
      setMatchingResult(res);
      setActiveView("matching");
      showToast("Skenario Demo Siap: Serbuk Kayu 300 kg untuk EcoForm Studio dimuat!", "info");
    }
  };

  // Trigger match search from a resource card
  const handleMatchFromResourceCard = (res: Resource) => {
    setPreselectedCategoryIdForMatch(res.categoryId);
    setActiveView("matching");
    showToast(`Mencocokkan kebutuhan untuk bahan: ${res.category}`, "info");
  };

  // Category Icon helper for filter tabs
  const getFilterIcon = (id: number | "all") => {
    if (id === "all") return <Layers className="w-3.5 h-3.5" />;
    switch (id) {
      case 1:
        return <Layers className="w-3.5 h-3.5 text-amber-700" />;
      case 2:
        return <Coffee className="w-3.5 h-3.5 text-stone-700" />;
      case 3:
        return <Scissors className="w-3.5 h-3.5 text-indigo-700" />;
      case 4:
        return <Trees className="w-3.5 h-3.5 text-emerald-700" />;
      default:
        return <Layers className="w-3.5 h-3.5" />;
    }
  };

  // Filtered Resources
  const filteredResources = data.resources.filter((res) => {
    const matchCat = selectedCategoryFilter === "all" || res.categoryId === selectedCategoryFilter;
    const matchSearch =
      searchQuery.trim() === "" ||
      res.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      res.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (res.providerBusinessName && res.providerBusinessName.toLowerCase().includes(searchQuery.toLowerCase()));

    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-[#fafbfc] flex flex-col font-sans text-slate-800 antialiased selection:bg-emerald-100 selection:text-emerald-900">
      {/* Toast Feedback with Smooth Animation */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-50 animate-fade-in max-w-md">
          <div
            className={`px-4 py-3 rounded-2xl shadow-lg border text-xs font-medium flex items-center gap-2.5 ${
              toast.type === "success"
                ? "bg-emerald-950 text-white border-emerald-800"
                : toast.type === "error"
                ? "bg-rose-950 text-white border-rose-800"
                : "bg-zinc-900 text-white border-zinc-800"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Main Header (Floating Minimalist Navbar) */}
      <AppHeader
        activeView={activeView}
        onNavigate={setActiveView}
        businesses={data.businesses}
        currentBusinessId={data.currentBusinessId}
        onSwitchBusiness={handleSwitchBusiness}
        onOpenPitch={() => setIsPitchModalOpen(true)}
        onRunGoldenDemo={handleRunGoldenDemo}
        onResetData={handleResetData}
        onOpenGuide={() => setIsGuideModalOpen(true)}
        onOpenAddResource={() => setIsResourceModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* ========================================================= */}
        {/* VIEW 1: BERANDA (OVERVIEW) — MINIMALIST & GENTLE         */}
        {/* ========================================================= */}
        {activeView === "overview" && (
          <div className="space-y-8 animate-fade-in">
            {/* Friendly Hero Banner: Warm, Aesthetic, No Heavy Data Wall */}
            <div className="rounded-3xl border border-zinc-200/70 bg-white p-7 sm:p-12 shadow-2xs text-center sm:text-left">
              <div className="max-w-2xl mx-auto sm:mx-0 space-y-3.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 rounded-full text-xs font-medium border border-emerald-100">
                  <Leaf className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Platform Daur Pakai Bahan Sisa Lokal (SDG 12)</span>
                </div>

                <h1
                  className="text-2xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-snug"
                  style={{ fontFamily: "'Mona Sans', sans-serif" }}
                >
                  Solusi Bahan Baku Daur Pakai <br className="hidden sm:inline" />
                  <span className="text-emerald-700">untuk Usaha Anda.</span>
                </h1>

                <p className="text-sm text-slate-600 leading-relaxed font-normal">
                  Jual sisa bahan dari bengkel Anda, atau temukan bahan baku berkualitas dengan harga jauh lebih hemat dari toko. Mudah digunakan oleh siapa saja.
                </p>
              </div>

              {/* 2 Clean Primary Action Cards: The Two Paths */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-8 pt-6 border-t border-zinc-100">
                {/* Jalur A: Punya Bahan Sisa */}
                <div
                  onClick={() => setIsResourceModalOpen(true)}
                  className="group p-6 rounded-2xl bg-[#fafafa] hover:bg-emerald-50/40 border border-zinc-200/60 hover:border-emerald-300 transition-all duration-200 cursor-pointer flex flex-col justify-between text-left"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <PackagePlus className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mb-1">
                      Saya Punya Bahan Sisa (Mau Jual)
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed mb-4 font-normal">
                      Punya serbuk kayu, ampas kopi, atau kain perca menumpuk di bengkel? Daftarkan di sini agar dibeli pengrajin sekitar.
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 group-hover:translate-x-0.5 transition-transform">
                    <span>+ Pasang Bahan Sekarang</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>

                {/* Jalur B: Butuh Bahan Baku Murah */}
                <div
                  onClick={() => setActiveView("matching")}
                  className="group p-6 rounded-2xl bg-[#fafafa] hover:bg-emerald-50/40 border border-zinc-200/60 hover:border-emerald-300 transition-all duration-200 cursor-pointer flex flex-col justify-between text-left"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <Search className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-slate-900 mb-1">
                      Saya Butuh Bahan Baku Murah (Mau Beli)
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed mb-4 font-normal">
                      Cari bahan hemat untuk produksi briket, media tanam, atau kerajinan. Sistem kami akan mencocokkan stok terdekat.
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 group-hover:translate-x-0.5 transition-transform">
                    <span>Cari Bahan yang Cocok</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>

              {/* 1-Click Fast Demo Pill Banner */}
              <div className="mt-5 p-3.5 sm:p-4 rounded-2xl bg-zinc-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                  <span className="text-zinc-300">
                    Ingin melihat contoh hasil cocok tanpa perlu ketik?
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleRunGoldenDemo}
                  className="px-3.5 py-1.5 bg-emerald-700 hover:bg-emerald-600 text-white font-medium rounded-xl transition-colors cursor-pointer shrink-0 self-start sm:self-auto"
                >
                  Coba Demo Cepat (1-Detik) →
                </button>
              </div>
            </div>

            {/* 3 Langkah Mudah (Sangat Jelas untuk Siapapun) */}
            <div className="bg-white rounded-3xl border border-zinc-200/70 p-6 sm:p-8 shadow-2xs">
              <div className="mb-5">
                <h3 className="text-base font-semibold text-slate-900">3 Langkah Mudah di ReSource</h3>
                <p className="text-xs text-slate-500">Alur sederhana tanpa istilah rumit</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 text-xs">
                <div className="p-4 rounded-2xl bg-[#fafafa] border border-zinc-100 space-y-1.5">
                  <span className="w-6 h-6 rounded-lg bg-emerald-100/70 text-emerald-900 font-semibold flex items-center justify-center text-xs">
                    1
                  </span>
                  <h4 className="font-semibold text-slate-800 text-sm">Pilih Bahan</h4>
                  <p className="text-slate-500 leading-relaxed font-normal">
                    Penjual memasang sisa bahan yang ada, atau pembeli memilih jenis yang dicari.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#fafafa] border border-zinc-100 space-y-1.5">
                  <span className="w-6 h-6 rounded-lg bg-emerald-100/70 text-emerald-900 font-semibold flex items-center justify-center text-xs">
                    2
                  </span>
                  <h4 className="font-semibold text-slate-800 text-sm">Sistem Cocokkan</h4>
                  <p className="text-slate-500 leading-relaxed font-normal">
                    Sistem otomatis menghitung jarak terdekat, ketersediaan stok, dan harga paling hemat.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#fafafa] border border-zinc-100 space-y-1.5">
                  <span className="w-6 h-6 rounded-lg bg-emerald-100/70 text-emerald-900 font-semibold flex items-center justify-center text-xs">
                    3
                  </span>
                  <h4 className="font-semibold text-slate-800 text-sm">Sepakati & Angkut</h4>
                  <p className="text-slate-500 leading-relaxed font-normal">
                    Klik konfirmasi, angkut bahan sisa, dan nikmati penghematan tanpa limbah terbuang.
                  </p>
                </div>
              </div>
            </div>

            {/* Pilihan Bahan Terbaru Hari Ini */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-semibold text-slate-900">Bahan Sisa Tersedia Hari Ini</h3>
                  <p className="text-xs text-slate-500">Stok siap angkut dari bengkel sekitar Solo Raya</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveView("resources")}
                  className="px-3.5 py-1.5 bg-white border border-zinc-200/80 hover:bg-zinc-50 text-slate-700 text-xs font-medium rounded-xl transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <span>Buka Katalog ({data.resources.length})</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.resources.slice(0, 3).map((res) => (
                  <ResourceCard
                    key={res.id}
                    resource={res}
                    onMatchClick={handleMatchFromResourceCard}
                  />
                ))}
              </div>
            </div>

            {/* Calm, Subtle Impact Strip (No overwhelming charts or dense data on homepage) */}
            <div className="p-4 rounded-2xl bg-zinc-100/70 border border-zinc-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-600">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-medium text-slate-900 flex items-center gap-1.5">
                  <Scale className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Dampak Nyata:</span>
                </span>
                <span>{formatKg(impactMetrics.totalResourcesMatchedKg)} Bahan Teralihkan</span>
                <span>·</span>
                <span>{impactMetrics.totalTransactions} Transaksi Selesai</span>
              </div>

              <button
                type="button"
                onClick={() => setActiveView("impact")}
                className="font-medium text-emerald-800 hover:text-emerald-950 flex items-center gap-1 cursor-pointer"
              >
                <span>Lihat Laporan & Detail Transaksi</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* VIEW 2: RESOURCES (KATALOG MATERIAL SISA)                */}
        {/* ========================================================= */}
        {activeView === "resources" && (
          <div className="space-y-6 animate-fade-in">
            {/* Header & Controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-zinc-200/60">
              <div>
                <h1 className="text-xl font-semibold text-slate-900 tracking-tight">Katalog Bahan Sisa</h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  Daftar material sisa yang dipasang langsung oleh workshop mebel, roastery, dan konveksi di Solo Raya.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsResourceModalOpen(true)}
                className="px-4 py-2 bg-emerald-800 text-white font-medium rounded-xl hover:bg-emerald-900 shadow-2xs transition-all text-xs flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>+ Pasang Bahan Baru</span>
              </button>
            </div>

            {/* Filter Tabs & Search Bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
              {/* Category Filter Segments */}
              <div className="flex items-center gap-1 p-1 bg-zinc-200/50 rounded-xl overflow-x-auto">
                <button
                  type="button"
                  onClick={() => setSelectedCategoryFilter("all")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all cursor-pointer ${
                    selectedCategoryFilter === "all"
                      ? "bg-white text-slate-900 shadow-2xs font-semibold"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <span>Semua Bahan</span>
                  <span className="text-[10px] text-slate-400 font-normal">
                    ({data.resources.length})
                  </span>
                </button>

                {data.categories.map((cat) => {
                  const count = data.resources.filter((r) => r.categoryId === cat.id).length;
                  const isSelected = selectedCategoryFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setSelectedCategoryFilter(cat.id)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? "bg-white text-slate-900 shadow-2xs font-semibold"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {getFilterIcon(cat.id)}
                      <span>{cat.name}</span>
                      <span className="text-[10px] text-slate-400 font-normal">
                        ({count})
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Search Box */}
              <div className="relative min-w-[260px]">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Cari jenis bahan, lokasi, nama pabrik..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border border-zinc-200 bg-white text-slate-800 focus:outline-none focus:ring-1 focus:ring-emerald-700 focus:border-emerald-700 transition-colors"
                />
              </div>
            </div>

            {/* Resources Grid */}
            {filteredResources.length === 0 ? (
              <div className="p-12 text-center bg-white rounded-3xl border border-zinc-200/70">
                <Layers className="w-8 h-8 text-slate-300 mx-auto mb-2.5" />
                <h4 className="text-sm font-semibold text-slate-800">Tidak ada material yang cocok</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto leading-relaxed">
                  Coba ubah kata kunci pencarian atau klik kategori lain untuk melihat stok bahan sisa yang tersedia.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategoryFilter("all");
                    setSearchQuery("");
                  }}
                  className="mt-3.5 px-3.5 py-1.5 bg-zinc-100 hover:bg-zinc-200 text-slate-700 text-xs rounded-xl font-medium transition-colors cursor-pointer"
                >
                  Tampilkan Semua Bahan
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredResources.map((res) => (
                  <ResourceCard
                    key={res.id}
                    resource={res}
                    onMatchClick={handleMatchFromResourceCard}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* ========================================================= */}
        {/* VIEW 3: MATCHING (PENCOCOKAN CERDAS)                      */}
        {/* ========================================================= */}
        {activeView === "matching" && (
          <div className="space-y-6 animate-fade-in">
            {/* Page Header */}
            <div className="pb-3 border-b border-zinc-200/60">
              <h1 className="text-xl font-semibold text-slate-900 tracking-tight">Cari Jodoh Bahan Baku (Smart Matching)</h1>
              <p className="text-xs text-slate-500 mt-0.5">
                Mesin kami menghitung kecocokan secara transparan berdasarkan 4 faktor: <strong>Material (40%), Kuantitas (30%), Jarak (20%), dan Jadwal (10%)</strong>.
              </p>
            </div>

            {/* Requirement Input Form */}
            <RequirementForm
              categories={data.categories}
              businesses={data.businesses}
              currentBusinessId={data.currentBusinessId}
              onSearchMatch={handleSearchMatch}
              isLoading={isMatchingLoading}
              preselectedCategoryId={preselectedCategoryIdForMatch}
            />

            {/* Matching Results Section */}
            {isMatchingLoading ? (
              <div className="p-12 text-center bg-white rounded-3xl border border-zinc-200/70 shadow-2xs">
                <div className="w-10 h-10 border-3 border-emerald-800 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <h4 className="text-sm font-semibold text-slate-800">Menganalisis Kategori, Jarak & Jadwal...</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
                  Mencari supplier terdekat dengan stok mencukupi dan menghitung estimasi penghematan biaya produksi Anda.
                </p>
              </div>
            ) : matchingResult ? (
              <div className="space-y-6">
                {matchingResult.recommendedMatch ? (
                  <div>
                    <MatchCard
                      candidate={matchingResult.recommendedMatch}
                      isRecommended={true}
                      onConfirmClick={handleOpenConfirmModal}
                    />

                    {/* Secondary Candidates if available */}
                    {matchingResult.candidates.length > 1 && (
                      <div className="mt-8 space-y-3.5">
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-semibold text-slate-800">
                            Pilihan Alternatif Lainnya ({matchingResult.candidates.length - 1})
                          </h4>
                          <span className="text-xs text-slate-400">Kandidat lain yang juga memenuhi kriteria</span>
                        </div>

                        <div className="space-y-3.5">
                          {matchingResult.candidates.slice(1).map((cand) => (
                            <MatchCard
                              key={cand.id}
                              candidate={cand}
                              isRecommended={false}
                              onConfirmClick={handleOpenConfirmModal}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="p-12 text-center bg-white rounded-3xl border border-zinc-200/70">
                    <AlertCircle className="w-8 h-8 text-amber-500 mx-auto mb-2.5" />
                    <h4 className="text-sm font-semibold text-slate-800">Belum Ada Stok yang Cocok</h4>
                    <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 leading-relaxed">
                      Belum ada penyedia dengan kategori tersebut yang memiliki stok cukup di sekitar wilayah Anda. Anda dapat mencoba menurunkan kuantitas yang dicari atau memilih kategori bahan lain.
                    </p>
                  </div>
                )}
              </div>
            ) : null}
          </div>
        )}

        {/* ========================================================= */}
        {/* VIEW 4: IMPACT DASHBOARD (LAPORAN & DAMPAK LENGKAP)      */}
        {/* ========================================================= */}
        {activeView === "impact" && (
          <div className="space-y-6 animate-fade-in">
            {/* Header */}
            <div className="pb-3 border-b border-zinc-200/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-xl font-semibold text-slate-900 tracking-tight">Laporan Lengkap & Dampak Sirkular (SDG 12)</h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  Pusat data real-time penyerapan material sisa, audit transaksi B2B, dan estimasi reduksi emisi karbon.
                </p>
              </div>

              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 rounded-lg text-xs font-medium self-start sm:self-auto border border-emerald-100">
                <Leaf className="w-3.5 h-3.5 text-emerald-700" />
                <span>SDG Target 12.5 (Pencegahan & Daur Pakai Limbah)</span>
              </div>
            </div>

            {/* Impact Summary Component (All financial & audit tables live here cleanly) */}
            <ImpactSummary
              metrics={impactMetrics}
              transactions={data.transactions}
              onNavigateToMatching={() => setActiveView("matching")}
            />

            {/* Circular Value Flow */}
            <CircularFlow />
          </div>
        )}
      </main>

      {/* Main Footer */}
      <AppFooter />

      {/* Resource Creation Modal */}
      <ResourceFormModal
        isOpen={isResourceModalOpen}
        onClose={() => setIsResourceModalOpen(false)}
        categories={data.categories}
        businesses={data.businesses}
        currentBusinessId={data.currentBusinessId}
        onSave={handleCreateResource}
      />

      {/* Confirm Match Modal */}
      <ConfirmMatchModal
        isOpen={isConfirmModalOpen}
        onClose={() => setIsConfirmModalOpen(false)}
        candidate={selectedCandidateToConfirm}
        onConfirm={handleConfirmMatch}
      />

      {/* Pitch Strategy Modal (Top 5 Startup Pitch Deck) */}
      <PitchModal
        isOpen={isPitchModalOpen}
        onClose={() => setIsPitchModalOpen(false)}
        onRunGoldenDemo={handleRunGoldenDemo}
      />

      {/* Guide Modal for Beginners */}
      <GuideModal
        isOpen={isGuideModalOpen}
        onClose={() => setIsGuideModalOpen(false)}
        onNavigateToResources={() => setActiveView("resources")}
        onNavigateToMatching={() => setActiveView("matching")}
        onRunDemo={handleRunGoldenDemo}
      />
    </div>
  );
}
