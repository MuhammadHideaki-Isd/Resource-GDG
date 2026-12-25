/**
 * Unit Test Suite for ReSource Matching Engine & Contracts
 * Validating PRD, Database Schema, and Function Contracts (Doc 01, 02, 03, 07)
 */

import {
  calculateMaterialScore,
  calculateQuantityScore,
  calculateDistanceScore,
  calculateAvailabilityScore,
  calculateMatchScore
} from "../src/features/matching/scoring";
import { calculateBusinessValue } from "../src/features/matching/value-calculator";
import { processConfirmMatch } from "../src/features/transactions/transaction.service";
import { calculateImpact } from "../src/features/dashboard/dashboard.service";
import { Resource } from "../src/types/resource";
import { BuyerRequirement } from "../src/types/requirement";
import { MatchCandidate } from "../src/types/matching";
import { Transaction } from "../src/types/transaction";

let passed = 0;
let failed = 0;

function assert(condition: boolean, message: string) {
  if (condition) {
    console.log(`  ✓ PASS: ${message}`);
    passed++;
  } else {
    console.error(`  ✗ FAIL: ${message}`);
    failed++;
  }
}

console.log("\n🧪 Running ReSource Unit & Contract Tests...\n");

// 1. Material Score Tests
console.log("--- 1. Material Compatibility (40% Weight) ---");
assert(calculateMaterialScore(1, 1) === 100, "Identical category ID yields 100%");
assert(calculateMaterialScore(1, 2) === 0, "Different category ID yields 0%");

// 2. Quantity Score Tests
console.log("\n--- 2. Quantity Compatibility (30% Weight) ---");
assert(calculateQuantityScore(500, 300) === 100, "Stok 500kg >= Kebutuhan 300kg yields 100% (min constraint)");
assert(calculateQuantityScore(300, 300) === 100, "Exact match 300kg / 300kg yields 100%");
const partialQty = calculateQuantityScore(150, 300);
assert(partialQty === 50, `Stok 150kg / 300kg yields exactly 50% (got ${partialQty})`);

// 3. Distance Score Tests
console.log("\n--- 3. Distance Compatibility (20% Weight) ---");
assert(calculateDistanceScore(4) === 100, "0-5 km yields 100%");
assert(calculateDistanceScore(8) === 90, "6-10 km yields 90%");
assert(calculateDistanceScore(14) === 75, "11-20 km (Sukoharjo - Surakarta 14km) yields 75%");
assert(calculateDistanceScore(25) === 60, "21-30 km yields 60%");
assert(calculateDistanceScore(45) === 40, "> 30 km yields 40%");

// 4. Availability Score Tests
console.log("\n--- 4. Availability Compatibility (10% Weight) ---");
assert(
  calculateAvailabilityScore("2026-10-23", "2026-10-25") === 100,
  "Material available before needed date yields 100%"
);
assert(
  calculateAvailabilityScore("2026-10-25", "2026-10-25") === 100,
  "Material available exactly on needed date yields 100%"
);
assert(
  calculateAvailabilityScore("2026-10-30", "2026-10-25") === 0,
  "Material available 5 days after needed date yields 0%"
);

// 5. Total Match Score Formula
console.log("\n--- 5. Total Match Score Formula (40/30/20/10) ---");
const testScore = calculateMatchScore({
  material: 100,
  quantity: 100,
  distance: 75,
  availability: 100
});
// 100*0.4 + 100*0.3 + 75*0.2 + 100*0.1 = 40 + 30 + 15 + 10 = 95
assert(testScore === 95, `Expected 95%, got ${testScore}%`);

// 6. Economic Value Calculation
console.log("\n--- 6. Economic Value Calculation (PRD Golden Demo) ---");
const mockResource: Resource = {
  id: "res-test",
  providerId: "biz-01",
  categoryId: 1,
  title: "Serbuk Kayu Produksi",
  category: "Serbuk Kayu",
  quantityKg: 500,
  location: "Sukoharjo",
  city: "Sukoharjo",
  availableDate: "2026-10-23",
  indicativePricePerKg: 500,
  conditionStatus: "document_available",
  qualityStatus: "reported",
  documentStatus: "reported",
  status: "available",
  isDemo: true,
  createdAt: "2026-10-22T00:00:00Z"
};

const mockRequirement: BuyerRequirement = {
  id: "dem-test",
  buyerId: "biz-02",
  categoryId: 1,
  materialCategory: "Serbuk Kayu",
  quantityNeededKg: 300,
  maxPricePerKg: 650,
  destination: "Surakarta",
  location: "Surakarta",
  city: "Surakarta",
  neededDate: "2026-10-25",
  requiredSpecifications: [],
  status: "open",
  isDemo: true,
  createdAt: "2026-10-22T00:00:00Z"
};

const valueCalc = calculateBusinessValue({
  resource: mockResource,
  requirement: mockRequirement,
  alternativePricePerKg: 650
});

assert(valueCalc.matchedQuantityKg === 300, `Matched qty is 300 kg (got ${valueCalc.matchedQuantityKg})`);
assert(valueCalc.indicativeTransactionValue === 150000, `Transaction GMV is Rp150.000 (got ${valueCalc.indicativeTransactionValue})`);
assert(valueCalc.platformFee === 7500, `5% ReSource Fee is Rp7.500 (got ${valueCalc.platformFee})`);
assert(valueCalc.supplierRevenue === 142500, `Supplier Net is Rp142.500 (got ${valueCalc.supplierRevenue})`);
assert(valueCalc.estimatedBuyerSaving === 45000, `Buyer Saving (650-500)*300 is Rp45.000 (got ${valueCalc.estimatedBuyerSaving})`);

// 7. Double Booking & Confirmation Safeguard
console.log("\n--- 7. Transaction Confirmation & Safeguards ---");
const mockCandidate: MatchCandidate = {
  id: "match-test-1",
  resourceId: mockResource.id,
  demandId: mockRequirement.id,
  resource: mockResource,
  requirement: mockRequirement,
  scores: {
    materialScore: 100,
    quantityScore: 100,
    distanceScore: 75,
    availabilityScore: 100,
    matchScore: 95
  },
  factors: [],
  missingInformation: [],
  estimatedDistanceKm: 14,
  value: valueCalc,
  status: "recommended",
  createdAt: new Date().toISOString()
};

const confirmResult1 = processConfirmMatch({
  candidate: mockCandidate,
  existingTransactions: [],
  allResources: [mockResource],
  allDemands: [mockRequirement]
});

assert(confirmResult1.success === true, "First confirmation succeeds");
assert(confirmResult1.transaction?.transactionValue === 150000, "Transaction recorded with Rp150.000 value");
assert(confirmResult1.updatedResource?.quantityKg === 200, "Resource stock deducted: 500kg - 300kg = 200kg");

// Test double confirmation rejection
const existingTxList: Transaction[] = [confirmResult1.transaction!];
const confirmResult2 = processConfirmMatch({
  candidate: mockCandidate,
  existingTransactions: existingTxList,
  allResources: [confirmResult1.updatedResource!],
  allDemands: [mockRequirement]
});

assert(confirmResult2.success === false, "Second duplicate confirmation is rejected by double-booking protection");

// 8. Impact Aggregation
console.log("\n--- 8. Impact Aggregation (SDG 12) ---");
const impact = calculateImpact(existingTxList);
assert(impact.totalResourcesMatchedKg === 300, "Total kg matched is 300 kg");
assert(impact.totalTransactions === 1, "Total transactions count is 1");
assert(impact.totalTransactionValueIdr === 150000, "Total GMV is Rp150.000");
assert(impact.platformRevenueIdr === 7500, "Platform revenue is Rp7.500");
assert(impact.estimatedBuyerSavingsIdr === 45000, "Buyer savings is Rp45.000");

console.log(`\n========================================`);
console.log(`Test Results: ${passed} Passed, ${failed} Failed`);
console.log(`========================================\n`);

if (failed > 0) {
  process.exit(1);
}
