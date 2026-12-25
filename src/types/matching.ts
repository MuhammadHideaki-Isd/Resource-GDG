import { Resource } from "./resource";
import { BuyerRequirement } from "./requirement";

export type MatchFactorStatus = "match" | "partial" | "unknown" | "mismatch";

export interface MatchFactor {
  key: string;
  label: string;
  status: MatchFactorStatus;
  score: number;
  weight: number;
  explanation: string;
}

export interface MatchScoreBreakdown {
  materialScore: number;
  quantityScore: number;
  distanceScore: number;
  availabilityScore: number;
  matchScore: number;
}

export interface MatchValue {
  matchedQuantityKg: number;
  indicativeTransactionValue: number;
  platformFee: number;
  supplierRevenue: number;
  estimatedBuyerSaving: number;
  alternativePricePerKg: number;
  resourcePricePerKg: number;
}

export interface MatchCandidate {
  id: string;
  resourceId: string;
  demandId: string;
  resource: Resource;
  requirement: BuyerRequirement;
  scores: MatchScoreBreakdown;
  factors: MatchFactor[];
  missingInformation: string[];
  estimatedDistanceKm: number;
  value: MatchValue;
  status: "recommended" | "potential_match" | "confirmed" | "rejected";
  createdAt: string;
}

export interface MatchResponse {
  requestId: string;
  recommendedMatch: MatchCandidate | null;
  candidates: MatchCandidate[];
  summary: {
    candidateCount: number;
    bestScore: number;
  };
}
