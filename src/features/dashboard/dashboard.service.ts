import { Transaction, ImpactMetrics } from "../../types/transaction";

export interface CategoryBreakdown {
  categoryName: string;
  matchedKg: number;
  transactionCount: number;
  totalValueIdr: number;
}

/**
 * Pure aggregation function calculating SDG 12 impact metrics from completed transactions
 * Contract as defined in Document 02 & Document 03.
 */
export function calculateImpact(transactions: Transaction[]): ImpactMetrics {
  const completed = transactions.filter((tx) => tx.status === "completed");

  const totalResourcesMatchedKg = completed.reduce((sum, tx) => sum + (tx.quantityKg || 0), 0);
  const totalTransactions = completed.length;
  const totalTransactionValueIdr = completed.reduce((sum, tx) => sum + (tx.transactionValue || 0), 0);
  const estimatedBuyerSavingsIdr = completed.reduce((sum, tx) => sum + (tx.buyerSaving || 0), 0);
  const platformRevenueIdr = completed.reduce((sum, tx) => sum + (tx.platformFee || 0), 0);

  // Circular economy ecological estimation: ~0.45 kg of equivalent CO2 emission avoided
  // per kg of biological/wood byproduct prevented from open burning or anaerobic decomposition.
  const co2ReductionEstimateKg = Math.round(totalResourcesMatchedKg * 0.45);

  return {
    totalResourcesMatchedKg,
    totalTransactions,
    totalTransactionValueIdr,
    estimatedBuyerSavingsIdr,
    platformRevenueIdr,
    co2ReductionEstimateKg
  };
}

export function calculateCategoryBreakdowns(transactions: Transaction[]): CategoryBreakdown[] {
  const map = new Map<string, CategoryBreakdown>();

  const completed = transactions.filter((tx) => tx.status === "completed");

  completed.forEach((tx) => {
    const cat = tx.categoryName || "Lainnya";
    const existing = map.get(cat) || {
      categoryName: cat,
      matchedKg: 0,
      transactionCount: 0,
      totalValueIdr: 0
    };

    existing.matchedKg += tx.quantityKg;
    existing.transactionCount += 1;
    existing.totalValueIdr += tx.transactionValue;

    map.set(cat, existing);
  });

  return Array.from(map.values()).sort((a, b) => b.matchedKg - a.matchedKg);
}
