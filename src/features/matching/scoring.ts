import { MatchScoreBreakdown, MatchFactor } from "../../types/matching";
import { Resource } from "../../types/resource";
import { BuyerRequirement } from "../../types/requirement";

/**
 * Material Compatibility Score
 * Contract: Same category => 100, different => 0
 */
export function calculateMaterialScore(listingCategoryId: number, requestCategoryId: number): number {
  return listingCategoryId === requestCategoryId ? 100 : 0;
}

/**
 * Quantity Compatibility Score
 * Contract: min((available / needed) * 100, 100)
 */
export function calculateQuantityScore(quantityAvailableKg: number, quantityNeededKg: number): number {
  if (quantityNeededKg <= 0) return 0;
  const ratio = (quantityAvailableKg / quantityNeededKg) * 100;
  return Math.min(Math.round(ratio * 10) / 10, 100);
}

/**
 * Distance Compatibility Score
 * Rules from Doc 02:
 * 0–5 km = 100
 * 6–10 km = 90
 * 11–20 km = 75
 * 21–30 km = 60
 * > 30 km = 40
 */
export function calculateDistanceScore(distanceKm: number): number {
  if (distanceKm <= 5) return 100;
  if (distanceKm <= 10) return 90;
  if (distanceKm <= 20) return 75;
  if (distanceKm <= 30) return 60;
  return 40;
}

/**
 * Availability Compatibility Score
 * Contract: Available on or before needed date => 100, after needed date => 0
 */
export function calculateAvailabilityScore(availableDateStr: string, neededDateStr: string): number {
  if (!availableDateStr || !neededDateStr) return 50;

  const avail = new Date(availableDateStr).getTime();
  const need = new Date(neededDateStr).getTime();

  if (isNaN(avail) || isNaN(need)) return 50;

  // Available on or before needed date
  if (avail <= need) {
    return 100;
  }
  // If slightly delayed (within 3 days), partial score for flexibility
  const diffDays = Math.ceil((avail - need) / (1000 * 60 * 60 * 24));
  if (diffDays <= 3) {
    return 40;
  }
  return 0;
}

/**
 * Total Match Score Formula
 * Match Score = 40% Material + 30% Quantity + 20% Distance + 10% Availability
 */
export function calculateMatchScore(scores: {
  material: number;
  quantity: number;
  distance: number;
  availability: number;
}): number {
  const total =
    scores.material * 0.40 +
    scores.quantity * 0.30 +
    scores.distance * 0.20 +
    scores.availability * 0.10;

  return Math.round(total * 10) / 10;
}

/**
 * Build transparent factors breakdown and explanations
 */
export function buildMatchFactors(
  resource: Resource,
  requirement: BuyerRequirement,
  distanceKm: number,
  scores: MatchScoreBreakdown
): MatchFactor[] {
  return [
    {
      key: "material",
      label: "Kesesuaian Material (Bobot 40%)",
      status: scores.materialScore === 100 ? "match" : "mismatch",
      score: scores.materialScore,
      weight: 40,
      explanation:
        scores.materialScore === 100
          ? `Kategori material identik (${resource.category}) sesuai spesifikasi bahan baku buyer.`
          : `Kategori material tidak cocok (${resource.category} vs ${requirement.materialCategory}).`
    },
    {
      key: "quantity",
      label: "Kecukupan Kuantitas (Bobot 30%)",
      status: scores.quantityScore >= 100 ? "match" : scores.quantityScore >= 50 ? "partial" : "mismatch",
      score: scores.quantityScore,
      weight: 30,
      explanation:
        resource.quantityKg >= requirement.quantityNeededKg
          ? `Stok tersedia (${resource.quantityKg} kg) melampaui kebutuhan buyer (${requirement.quantityNeededKg} kg). Dapat dipenuhi penuh.`
          : `Stok tersedia (${resource.quantityKg} kg) hanya mencakup ${scores.quantityScore}% dari kebutuhan (${requirement.quantityNeededKg} kg). Kurang ${requirement.quantityNeededKg - resource.quantityKg} kg.`
    },
    {
      key: "distance",
      label: "Kedekatan Logistik (Bobot 20%)",
      status: scores.distanceScore >= 90 ? "match" : scores.distanceScore >= 70 ? "partial" : "mismatch",
      score: scores.distanceScore,
      weight: 20,
      explanation: `Jarak estimasi transportasi ${distanceKm} km (${resource.city} → ${requirement.city}), sangat efisien untuk pickup lokal tanpa ongkos kirim lintas pulau.`
    },
    {
      key: "availability",
      label: "Kesesuaian Jadwal (Bobot 10%)",
      status: scores.availabilityScore === 100 ? "match" : scores.availabilityScore > 0 ? "partial" : "mismatch",
      score: scores.availabilityScore,
      weight: 10,
      explanation:
        scores.availabilityScore === 100
          ? `Material siap diambil pada ${resource.availableDate}, sebelum batas kebutuhan produksi ${requirement.neededDate}.`
          : `Tanggal ketersediaan material (${resource.availableDate}) melewati batas kebutuhan (${requirement.neededDate}).`
    }
  ];
}
