export type EvidenceStatus = "reported" | "document_available" | "unknown";

export type ResourceStatus = "available" | "reserved" | "matched" | "inactive";

export interface Resource {
  id: string;
  providerId: string;
  categoryId: number;
  title: string;
  category: string;
  description?: string;
  quantityKg: number;
  location: string;
  city: string;
  availableDate: string;
  indicativePricePerKg: number;
  qualityGrade?: string;

  conditionStatus: EvidenceStatus;
  qualityStatus: EvidenceStatus;
  documentStatus: EvidenceStatus;

  status: ResourceStatus;
  isDemo: boolean;
  createdAt: string;
  providerBusinessName?: string;
}

export interface CreateResourceInput {
  providerId: string;
  categoryId: number;
  title: string;
  description?: string;
  quantityKg: number;
  indicativePricePerKg: number;
  location: string;
  city: string;
  availableDate: string;
  qualityGrade?: string;
  conditionStatus?: EvidenceStatus;
  qualityStatus?: EvidenceStatus;
  documentStatus?: EvidenceStatus;
}
