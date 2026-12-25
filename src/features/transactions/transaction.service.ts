import { Transaction } from "../../types/transaction";
import { MatchCandidate } from "../../types/matching";
import { Resource } from "../../types/resource";
import { BuyerRequirement } from "../../types/requirement";
import { generateId } from "../../lib/utils";

export interface ConfirmMatchResult {
  success: boolean;
  transaction?: Transaction;
  updatedResource?: Resource;
  updatedRequirement?: BuyerRequirement;
  error?: string;
}

/**
 * Execute Match Confirmation following database transaction contracts:
 * 1. Validate match candidate
 * 2. Prevent double confirmation on existing transactions
 * 3. Verify stock availability
 * 4. Deduct or fulfill inventory
 * 5. Create immutable Transaction record
 */
export function processConfirmMatch(params: {
  candidate: MatchCandidate;
  existingTransactions: Transaction[];
  allResources: Resource[];
  allDemands: BuyerRequirement[];
  agreedQuantityKg?: number;
}): ConfirmMatchResult {
  const { candidate, existingTransactions, allResources, allDemands, agreedQuantityKg } = params;

  // 1. Idempotency & double-booking prevention check
  const alreadyConfirmed = existingTransactions.some(
    (tx) => tx.matchId === candidate.id || (tx.demandId === candidate.demandId && tx.resourceId === candidate.resourceId)
  );

  if (alreadyConfirmed) {
    return {
      success: false,
      error: "Kandidat match ini sudah pernah dikonfirmasi sebelumnya menjadi transaksi."
    };
  }

  // 2. Locate active resource & demand
  const currentResource = allResources.find((r) => r.id === candidate.resourceId);
  const currentDemand = allDemands.find((d) => d.id === candidate.demandId);

  if (!currentResource) {
    return {
      success: false,
      error: "Listing resource material sisa tidak ditemukan dalam katalog."
    };
  }

  if (currentResource.status !== "available" && currentResource.status !== "reserved") {
    return {
      success: false,
      error: `Resource tidak dapat ditransaksikan karena berstatus: ${currentResource.status}`
    };
  }

  const quantityToTransact = agreedQuantityKg || candidate.value.matchedQuantityKg;

  if (currentResource.quantityKg < quantityToTransact) {
    return {
      success: false,
      error: `Stok material tidak mencukupi (Tersedia: ${currentResource.quantityKg} kg, Diminta: ${quantityToTransact} kg). Silakan refresh pencocokan.`
    };
  }

  // 3. Calculate financial metrics
  const unitPrice = currentResource.indicativePricePerKg;
  const transactionValue = quantityToTransact * unitPrice;
  const platformFee = Math.round(transactionValue * 0.05); // 5% ReSource Platform Fee
  const supplierRevenue = transactionValue - platformFee;
  const buyerSaving = candidate.value.estimatedBuyerSaving;

  // 4. Update Resource inventory & status
  const remainingStock = currentResource.quantityKg - quantityToTransact;
  const updatedResource: Resource = {
    ...currentResource,
    quantityKg: remainingStock,
    status: remainingStock <= 0 ? "matched" : "available"
  };

  // 5. Update Demand status
  const updatedRequirement: BuyerRequirement = {
    ...(currentDemand || candidate.requirement),
    status: "matched"
  };

  // 6. Generate completed Transaction record
  const transaction: Transaction = {
    id: generateId("tx"),
    matchId: candidate.id,
    resourceId: currentResource.id,
    demandId: candidate.demandId,
    resourceTitle: currentResource.title,
    categoryName: currentResource.category,
    providerId: currentResource.providerId,
    providerName: currentResource.providerBusinessName || "Resource Provider",
    buyerId: candidate.requirement.buyerId,
    buyerName: candidate.requirement.buyerBusinessName || "Resource Buyer",
    quantityKg: quantityToTransact,
    pricePerKg: unitPrice,
    transactionValue,
    platformFee,
    supplierRevenue,
    buyerSaving,
    status: "completed",
    transactionTime: new Date().toISOString(),
    isDemo: false
  };

  return {
    success: true,
    transaction,
    updatedResource,
    updatedRequirement
  };
}
