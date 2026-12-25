import React, { useState } from "react";
import { Business } from "../../types/business";
import {
  Recycle,
  Sparkles,
  Presentation,
  RotateCcw,
  Building2,
  ChevronDown,
  Check,
  LayoutDashboard,
  Layers,
  Search,
  BarChart3,
  HelpCircle,
  Plus,
  MoreHorizontal
} from "lucide-react";

export type NavView = "overview" | "resources" | "matching" | "impact";

interface AppHeaderProps {
  activeView: NavView;
  onNavigate: (view: NavView) => void;
  businesses: Business[];
  currentBusinessId: string;
  onSwitchBusiness: (businessId: string) => void;
  onOpenPitch: () => void;
  onRunGoldenDemo: () => void;
  onResetData: () => void;
  onOpenGuide: () => void;
  onOpenAddResource: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  activeView,
  onNavigate,
  businesses,
  currentBusinessId,
  onSwitchBusiness,
  onOpenPitch,
  onRunGoldenDemo,
  onResetData,
  onOpenGuide,
  onOpenAddResource
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);

  const currentBusiness = businesses.find((b) => b.id === currentBusinessId) || businesses[0];

  const navItems: { key: NavView; label: string; icon: React.ReactNode }[] = [
    { key: "overview", label: "Beranda", icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
    { key: "resources", label: "Katalog Bahan", icon: <Layers className="w-3.5 h-3.5" /> },
    { key: "matching", label: "Cari Jodoh Bahan", icon: <Search className="w-3.5 h-3.5" /> },
    { key: "impact", label: "Dampak & Laporan", icon: <BarChart3 className="w-3.5 h-3.5" /> }
  ];

  return (
    <header className="sticky top-2 sm:top-4 z-40 px-3 sm:px-6 max-w-7xl mx-auto w-full">
      <div className="glass-nav rounded-2xl border border-zinc-200/70 shadow-xs px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <div
          onClick={() => onNavigate("overview")}
          className="flex items-center gap-2.5 cursor-pointer select-none shrink-0 group"
        >
          <div className="w-8 h-8 rounded-xl bg-emerald-800 text-white flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-105">
            <Recycle className="w-4 h-4 text-emerald-200" />
          </div>
          <div className="flex flex-col">
            <span className="text-base font-semibold tracking-tight text-zinc-900 leading-none">
              Re<span className="text-emerald-700">Source</span>
            </span>
            <span className="text-[10px] text-zinc-400 font-normal tracking-wide mt-0.5">
              B2B Circular Value
            </span>
          </div>
        </div>

        {/* Center Nav Items (Clean, rounded pill with smooth hover) */}
        <nav className="hidden md:flex items-center gap-1 p-1 bg-zinc-100/70 rounded-xl border border-zinc-200/40">
          {navItems.map((item) => {
            const isActive = activeView === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onNavigate(item.key)}
                className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium rounded-lg transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-white text-zinc-900 shadow-2xs font-semibold"
                    : "text-zinc-500 hover:text-zinc-800 hover:bg-white/50"
                }`}
              >
                <span className={isActive ? "text-emerald-700" : "text-zinc-400"}>
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          {/* Quick Demo Button */}
          <button
            type="button"
            onClick={onRunGoldenDemo}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-800/90 hover:bg-emerald-800 text-white text-xs font-medium rounded-xl shadow-2xs hover:shadow-xs transition-all duration-200 cursor-pointer"
            title="Klik untuk mencoba simulasi kecocokan dalam 1 detik"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-300" />
            <span>Demo 1-Klik</span>
          </button>

          {/* Business Switcher Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center gap-2 px-2.5 py-1.5 rounded-xl border border-zinc-200/80 bg-white hover:bg-zinc-50 text-xs text-zinc-700 transition-colors cursor-pointer"
            >
              <div className="w-6 h-6 rounded-lg bg-emerald-50 text-emerald-800 font-semibold flex items-center justify-center text-xs shrink-0">
                {currentBusiness?.avatarInitials || "B"}
              </div>
              <div className="text-left leading-tight hidden lg:block">
                <span className="font-medium text-zinc-800 truncate max-w-[110px] block">
                  {currentBusiness?.name}
                </span>
              </div>
              <ChevronDown className={`w-3 h-3 text-zinc-400 transition-transform duration-200 ${isDropdownOpen ? "rotate-180" : ""}`} />
            </button>

            {isDropdownOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsDropdownOpen(false)} />
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-lg border border-zinc-200/80 py-2 z-50 animate-fade-in text-xs">
                  <div className="px-3.5 py-2 border-b border-zinc-100">
                    <span className="font-semibold text-zinc-900 block">Pilih Akun Simulasi</span>
                    <span className="text-[11px] text-zinc-400">
                      Ganti peran untuk mencoba sebagai Penjual atau Pembeli
                    </span>
                  </div>

                  <div className="p-1 space-y-0.5">
                    {businesses.map((b) => {
                      const isSelected = b.id === currentBusinessId;
                      const isSupplier = b.id === "biz-01" || b.id === "biz-03";
                      return (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => {
                            onSwitchBusiness(b.id);
                            setIsDropdownOpen(false);
                          }}
                          className={`w-full p-2.5 rounded-xl text-left transition-colors flex items-center justify-between cursor-pointer ${
                            isSelected
                              ? "bg-emerald-50 text-emerald-950 font-semibold"
                              : "hover:bg-zinc-50 text-zinc-600"
                          }`}
                        >
                          <div>
                            <div className="font-medium text-zinc-800">{b.name}</div>
                            <div className="text-[10px] text-zinc-400 flex items-center gap-1.5 mt-0.5">
                              <span className={`px-1.5 py-0.2 rounded ${
                                isSupplier ? "bg-amber-50 text-amber-800" : "bg-sky-50 text-sky-800"
                              }`}>
                                {isSupplier ? "Penjual Limbah" : "Pembeli/UMKM"}
                              </span>
                              <span>· {b.city}</span>
                            </div>
                          </div>
                          {isSelected && <Check className="w-3.5 h-3.5 text-emerald-700" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* More Menu (Pitch, Panduan, Reset) in a clean 3-dot trigger */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsMoreOpen(!isMoreOpen)}
              className="p-1.5 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 rounded-xl transition-colors cursor-pointer"
              title="Menu Bantuan & Info"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>

            {isMoreOpen && (
              <>
                <div className="fixed inset-0 z-40" onClick={() => setIsMoreOpen(false)} />
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-lg border border-zinc-200/80 py-1.5 z-50 animate-fade-in text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setIsMoreOpen(false);
                      onOpenGuide();
                    }}
                    className="w-full px-3.5 py-2 text-left hover:bg-zinc-50 flex items-center gap-2 text-zinc-700 cursor-pointer"
                  >
                    <HelpCircle className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Panduan Pemula</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsMoreOpen(false);
                      onOpenPitch();
                    }}
                    className="w-full px-3.5 py-2 text-left hover:bg-zinc-50 flex items-center gap-2 text-zinc-700 cursor-pointer"
                  >
                    <Presentation className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Dek Pitching Startup</span>
                  </button>

                  <div className="my-1 border-t border-zinc-100" />

                  <button
                    type="button"
                    onClick={() => {
                      setIsMoreOpen(false);
                      onResetData();
                    }}
                    className="w-full px-3.5 py-2 text-left hover:bg-zinc-50 flex items-center gap-2 text-zinc-500 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 text-zinc-400" />
                    <span>Reset Data ke Awal</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Nav Tabs */}
      <div className="md:hidden mt-2 glass-nav rounded-xl border border-zinc-200/60 p-1 flex items-center justify-around text-xs">
        {navItems.map((item) => {
          const isActive = activeView === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onNavigate(item.key)}
              className={`flex-1 py-1.5 px-2 text-center rounded-lg transition-colors cursor-pointer flex flex-col items-center gap-0.5 ${
                isActive
                  ? "bg-white text-emerald-950 font-semibold shadow-2xs"
                  : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              <span>{item.icon}</span>
              <span className="text-[10px]">{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
