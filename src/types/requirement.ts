export type RequirementStatus = "open" | "matched" | "fulfilled" | "cancelled";

export interface BuyerRequirement {
  id: string;
  buyerId: string;
  buyerBusinessName?: string;
  categoryId: number;
  materialCategory: string;
  quantityNeededKg: number;
  maxPricePerKg: number;
  destination: string;
  location: string;
  city: string;
  neededDate: string;
  requiredQuality?: string;
  requiredSpecifications: string[];
  notes?: string;
  status: RequirementStatus;
  isDemo: boolean;
  createdAt: string;
}

export interface CreateRequirementInput {
  buyerId: string;
  categoryId: number;
  quantityNeededKg: number;
  maxPricePerKg: number;
  destination: string;
  location: string;
  city: string;
  neededDate: string;
  requiredQuality?: string;
  requiredSpecifications?: string[];
  notes?: string;
}
