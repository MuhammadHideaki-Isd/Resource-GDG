import { BuyerRequirement, CreateRequirementInput } from "../../types/requirement";
import { generateId } from "../../lib/utils";
import { ValidationResult } from "../resources/resource.service";

export function validateRequirementInput(input: Partial<CreateRequirementInput>): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.categoryId) {
    errors.categoryId = "Kategori material yang dicari wajib dipilih";
  }
  if (!input.quantityNeededKg || input.quantityNeededKg <= 0) {
    errors.quantityNeededKg = "Jumlah kebutuhan material harus lebih dari 0 kg";
  }
  if (input.maxPricePerKg === undefined || input.maxPricePerKg === null || input.maxPricePerKg < 0) {
    errors.maxPricePerKg = "Batas harga maksimum harus 0 atau lebih (Rp/kg)";
  }
  if (!input.neededDate) {
    errors.neededDate = "Tanggal kebutuhan wajib ditentukan";
  }
  if (!input.location || input.location.trim().length === 0) {
    errors.location = "Tujuan pengiriman / lokasi buyer wajib diisi";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
}

export function createRequirementObject(
  input: CreateRequirementInput,
  categoryName: string,
  buyerBusinessName: string
): BuyerRequirement {
  return {
    id: generateId("dem"),
    buyerId: input.buyerId,
    buyerBusinessName,
    categoryId: input.categoryId,
    materialCategory: categoryName,
    quantityNeededKg: Number(input.quantityNeededKg),
    maxPricePerKg: Number(input.maxPricePerKg),
    destination: input.destination || input.location,
    location: input.location.trim(),
    city: input.city.trim() || "Surakarta",
    neededDate: input.neededDate,
    requiredQuality: input.requiredQuality || "Grade A",
    requiredSpecifications: input.requiredSpecifications || [],
    notes: input.notes?.trim() || "",
    status: "open",
    isDemo: false,
    createdAt: new Date().toISOString()
  };
}
