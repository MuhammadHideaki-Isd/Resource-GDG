export type TransactionStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface Transaction {
  id: string;
  matchId: string;
  resourceId: string;
  demandId: string;
  resourceTitle: string;
  categoryName: string;
  providerId: string;
  providerName: string;
  buyerId: string;
  buyerName: string;
  quantityKg: number;
  pricePerKg: number;
  transactionValue: number;
  platformFee: number;
  supplierRevenue: number;
  buyerSaving: number;
  status: TransactionStatus;
  transactionTime: string;
  isDemo: boolean;
}

export interface ImpactMetrics {
  totalResourcesMatchedKg: number;
  totalTransactions: number;
  totalTransactionValueIdr: number;
  estimatedBuyerSavingsIdr: number;
  platformRevenueIdr: number;
  co2ReductionEstimateKg?: number;
}
