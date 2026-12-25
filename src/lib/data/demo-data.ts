import { Business, Category } from "../../types/business";
import { Resource } from "../../types/resource";
import { BuyerRequirement } from "../../types/requirement";
import { Transaction } from "../../types/transaction";

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: 1,
    name: "Serbuk Kayu",
    slug: "serbuk-kayu",
    icon: "layers",
    defaultAlternativePrice: 650,
    description: "Serbuk gergaji dan serutan kayu dari industri mebel dan perkayuan.",
    potentialUses: ["Briket biomassa", "Papan partikel (particle board)", "Media tanam jamur", "Peredam suara ramah lingkungan"]
  },
  {
    id: 2,
    name: "Ampas Kopi",
    slug: "ampas-kopi",
    icon: "coffee",
    defaultAlternativePrice: 3200,
    description: "Ampas kopi dari roastery, kafe, dan produsen minuman dingin.",
    potentialUses: ["Scrub kosmetik alami", "Bioplastik kopi", "Briket arang kopi", "Kompos organik kaya nitrogen"]
  },
  {
    id: 3,
    name: "Potongan Kain",
    slug: "potongan-kain",
    icon: "scissors",
    defaultAlternativePrice: 9000,
    description: "Sisa kain perca dari konveksi pakaian, garmen, dan penjahit busana.",
    potentialUses: ["Insulasi termal ramah lingkungan", "Tas belanja daur ulang", "Isian bantal & kasur (shoddy)", "Lap pembersih industri"]
  },
  {
    id: 4,
    name: "Potongan Kayu",
    slug: "potongan-kayu",
    icon: "trees",
    defaultAlternativePrice: 1100,
    description: "Potongan off-cut balok dan papan kayu solid dari pembuatan mebel.",
    potentialUses: ["Kerajinan tangan kayu", "Finger-joint boards", "Blok mainan edukasi", "Alat makan kayu kecil"]
  }
];

export const INITIAL_BUSINESSES: Business[] = [
  {
    id: "biz-01",
    name: "Karya Kayu Workshop",
    businessType: "Workshop Furnitur & Interior",
    address: "Kawasan Industri Mebel, Gatak",
    city: "Sukoharjo",
    phone: "0812-2580-0001",
    rating: 4.8,
    avatarInitials: "KK"
  },
  {
    id: "biz-02",
    name: "EcoForm Studio",
    businessType: "UMKM Produk Olahan Kayu & Biomassa",
    address: "Jl. Slamet Riyadi No. 128",
    city: "Surakarta",
    phone: "0812-2580-0002",
    rating: 4.9,
    avatarInitials: "EF"
  },
  {
    id: "biz-03",
    name: "Kopi Tengah Kota",
    businessType: "Coffee Roastery & Café Collective",
    address: "Jl. Ronggowarsito No. 42",
    city: "Surakarta",
    phone: "0812-2580-0003",
    rating: 4.6,
    avatarInitials: "KT"
  },
  {
    id: "biz-04",
    name: "GreenCraft Collective",
    businessType: "UMKM Produk Sirkular Ramah Lingkungan",
    address: "Jl. Veteran No. 77",
    city: "Surakarta",
    phone: "0812-2580-0004",
    rating: 4.9,
    avatarInitials: "GC"
  }
];

export const INITIAL_RESOURCES: Resource[] = [
  {
    id: "res-01",
    providerId: "biz-01",
    providerBusinessName: "Karya Kayu Workshop",
    categoryId: 1,
    category: "Serbuk Kayu",
    title: "Serbuk Kayu Kering Produksi",
    description: "Serbuk kayu jati dan mahoni hasil serut presisi pembuatan meja makan. Bersih dari paku, kelembapan <12%, disimpan dalam karung 25kg.",
    quantityKg: 500,
    indicativePricePerKg: 500,
    qualityGrade: "Grade A",
    conditionStatus: "document_available",
    qualityStatus: "document_available",
    documentStatus: "reported",
    availableDate: "2026-10-23",
    location: "Gatak, Sukoharjo",
    city: "Sukoharjo",
    status: "available",
    isDemo: true,
    createdAt: "2026-10-21T08:00:00Z"
  },
  {
    id: "res-02",
    providerId: "biz-03",
    providerBusinessName: "Kopi Tengah Kota",
    categoryId: 2,
    category: "Ampas Kopi",
    title: "Ampas Kopi Kering Terpilah",
    description: "Ampas kopi hasil seduhan espresso & cold brew harian. Sudah melalui penirisan dan pengeringan oven rendah suhu, siap olah.",
    quantityKg: 120,
    indicativePricePerKg: 2500,
    qualityGrade: "Grade A",
    conditionStatus: "document_available",
    qualityStatus: "reported",
    documentStatus: "reported",
    availableDate: "2026-10-24",
    location: "Banjarsari, Surakarta",
    city: "Surakarta",
    status: "available",
    isDemo: true,
    createdAt: "2026-10-21T10:30:00Z"
  },
  {
    id: "res-03",
    providerId: "biz-01",
    providerBusinessName: "Karya Kayu Workshop",
    categoryId: 3,
    category: "Potongan Kain",
    title: "Potongan Kain Katun & Linen",
    description: "Perca sisa upholstery jok kursi dan sofa. Bahan 100% serat alami, dipilah warna krem dan abu-abu, ukuran 15-40 cm.",
    quantityKg: 180,
    indicativePricePerKg: 4500,
    qualityGrade: "Grade B",
    conditionStatus: "reported",
    qualityStatus: "reported",
    documentStatus: "unknown",
    availableDate: "2026-10-26",
    location: "Gatak, Sukoharjo",
    city: "Sukoharjo",
    status: "available",
    isDemo: true,
    createdAt: "2026-10-22T04:15:00Z"
  },
  {
    id: "res-04",
    providerId: "biz-01",
    providerBusinessName: "Karya Kayu Workshop",
    categoryId: 4,
    category: "Potongan Kayu",
    title: "Potongan Balok Kayu Solid Kecil",
    description: "Off-cut balok mahoni panjang 10-30 cm, tebal 3-5 cm. Cocok untuk mainan kayu edukasi, handle pisau, atau perkakas mini.",
    quantityKg: 220,
    indicativePricePerKg: 700,
    qualityGrade: "Grade A",
    conditionStatus: "document_available",
    qualityStatus: "document_available",
    documentStatus: "reported",
    availableDate: "2026-10-24",
    location: "Gatak, Sukoharjo",
    city: "Sukoharjo",
    status: "available",
    isDemo: true,
    createdAt: "2026-10-22T06:00:00Z"
  }
];

export const INITIAL_DEMANDS: BuyerRequirement[] = [
  {
    id: "dem-01",
    buyerId: "biz-02",
    buyerBusinessName: "EcoForm Studio",
    categoryId: 1,
    materialCategory: "Serbuk Kayu",
    quantityNeededKg: 300,
    maxPricePerKg: 650,
    destination: "Workshop EcoForm, Jebres",
    location: "Jebres, Surakarta",
    city: "Surakarta",
    neededDate: "2026-10-25",
    requiredQuality: "Grade A",
    requiredSpecifications: ["Kadar air <15%", "Bebas paku/logam", "Kayu keras"],
    notes: "Bahan baku briket biomassa dan panel partikel ramah lingkungan pesanan B2B batch November.",
    status: "open",
    isDemo: true,
    createdAt: "2026-10-22T07:00:00Z"
  },
  {
    id: "dem-02",
    buyerId: "biz-04",
    buyerBusinessName: "GreenCraft Collective",
    categoryId: 2,
    materialCategory: "Ampas Kopi",
    quantityNeededKg: 50,
    maxPricePerKg: 3000,
    destination: "Studio GreenCraft, Serengan",
    location: "Serengan, Surakarta",
    city: "Surakarta",
    neededDate: "2026-10-26",
    requiredQuality: "Grade A",
    requiredSpecifications: ["Sudah dikeringkan", "Tidak berjamur"],
    notes: "Campuran media tanam pot ramah lingkungan dan pigmen biomaterial.",
    status: "open",
    isDemo: true,
    createdAt: "2026-10-22T08:30:00Z"
  }
];

export const INITIAL_TRANSACTIONS: Transaction[] = [];

export interface StorageData {
  categories: Category[];
  businesses: Business[];
  resources: Resource[];
  demands: BuyerRequirement[];
  transactions: Transaction[];
  currentBusinessId: string;
}

const STORAGE_KEY = "resource_b2b_platform_data_v1";

export function loadStoredData(): StorageData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.resources) && Array.isArray(parsed.demands)) {
        return parsed;
      }
    }
  } catch (e) {
    console.warn("Failed to parse stored ReSource data, resetting to initial seed:", e);
  }

  const initial: StorageData = {
    categories: INITIAL_CATEGORIES,
    businesses: INITIAL_BUSINESSES,
    resources: INITIAL_RESOURCES,
    demands: INITIAL_DEMANDS,
    transactions: INITIAL_TRANSACTIONS,
    currentBusinessId: "biz-02" // default active business: EcoForm Studio (Buyer) or can switch to Karya Kayu (Supplier)
  };

  saveStoredData(initial);
  return initial;
}

export function saveStoredData(data: StorageData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.error("Failed to save data to localStorage:", e);
  }
}

export function resetStoredData(): StorageData {
  const initial: StorageData = {
    categories: INITIAL_CATEGORIES,
    businesses: INITIAL_BUSINESSES,
    resources: structuredClone(INITIAL_RESOURCES),
    demands: structuredClone(INITIAL_DEMANDS),
    transactions: [],
    currentBusinessId: "biz-02"
  };
  saveStoredData(initial);
  return initial;
}
