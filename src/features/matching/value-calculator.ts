import { MatchValue } from "../../types/matching";
import { Resource } from "../../types/resource";
import { BuyerRequirement } from "../../types/requirement";

export const DEFAULT_PLATFORM_FEE_RATE = 0.05; // 5% ReSource Transaction Fee as specified in PRD & Doc 06

/**
 * Calculate indicative B2B transaction value, platform revenue, supplier proceeds, and buyer savings
 * following Document 01, 02, and 07.
 */
export function calculateBusinessValue(params: {
  resource: Resource;
  requirement: BuyerRequirement;
  agreedQuantityKg?: number;
  alternativePricePerKg?: number;
  platformFeeRate?: number;
}): MatchValue {
  const {
    resource,
    requirement,
    agreedQuantityKg,
    alternativePricePerKg: customAltPrice,
    platformFeeRate = DEFAULT_PLATFORM_FEE_RATE
  } = params;

  // The matched quantity is the minimum of available stock and buyer's requirement, or agreed quantity
  const matchedQuantityKg = agreedQuantityKg
    ? Math.min(agreedQuantityKg, resource.quantityKg)
    : Math.min(resource.quantityKg, requirement.quantityNeededKg);

  const resourcePricePerKg = resource.indicativePricePerKg || 0;

  // Reference alternative market price (virgin raw material equivalent)
  // Uses buyer's willingness to pay or reference benchmark price
  const alternativePricePerKg =
    customAltPrice ||
    requirement.maxPricePerKg ||
    resourcePricePerKg * 1.3;

  const indicativeTransactionValue = matchedQuantityKg * resourcePricePerKg;

  // ReSource platform fee (5%)
  const platformFee = Math.round(indicativeTransactionValue * platformFeeRate);

  // Supplier net proceeds
  const supplierRevenue = indicativeTransactionValue - platformFee;

  // Estimated gross buyer saving against alternative market price
  const estimatedBuyerSaving = Math.max(
    0,
    (alternativePricePerKg - resourcePricePerKg) * matchedQuantityKg
  );

  return {
    matchedQuantityKg,
    indicativeTransactionValue,
    platformFee,
    supplierRevenue,
    estimatedBuyerSaving,
    alternativePricePerKg,
    resourcePricePerKg
  };
}
