import { Resource, CreateResourceInput } from "../../types/resource";
import { generateId } from "../../lib/utils";

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
}

export function validateResourceInput(input: Partial<CreateResourceInput>): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.title || input.title.trim().length < 3) {
    errors.title = "Nama material sisa wajib diisi (minimal 3 karakter)";
  }
  if (!input.categoryId) {
    errors.categoryId = "Kategori material wajib dipilih";
  }
  if (!input.quantityKg || input.quantityKg <= 0) {
    errors.quantityKg = "Jumlah material harus lebih dari 0 kg";
  }
  if (input.indicativePricePerKg === undefined || input.indicativePricePerKg === null || input.indicativePricePerKg < 0) {
    errors.indicativePricePerKg = "Harga indikatif harus 0 atau lebih (Rp/kg)";
  }
  if (!input.location || input.location.trim().length === 0) {
    errors.location = "Lokasi gudang/workshop material wajib diisi";
  }
  if (!input.availableDate) {
    errors.availableDate = "Tanggal material tersedia wajib diisi";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export function createResourceObject(
  input: CreateResourceInput,
  categoryName: string,
  providerBusinessName: string
): Resource {
  return {
    id: generateId("res"),
    providerId: input.providerId,
    providerBusinessName,
    categoryId: input.categoryId,
    category: categoryName,
    title: input.title.trim(),
    description: input.description?.trim() || "",
    quantityKg: Number(input.quantityKg),
    indicativePricePerKg: Number(input.indicativePricePerKg),
    qualityGrade: input.qualityGrade || "Grade A",
    conditionStatus: input.conditionStatus || "reported",
    qualityStatus: input.qualityStatus || "reported",
    documentStatus: input.documentStatus || "unknown",
    availableDate: input.availableDate,
    location: input.location.trim(),
    city: input.city.trim() || "Sukoharjo",
    status: "available",
    isDemo: false,
    createdAt: new Date().toISOString()
  };
}
