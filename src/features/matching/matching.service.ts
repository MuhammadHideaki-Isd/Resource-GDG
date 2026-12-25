import { MatchCandidate, MatchResponse, MatchScoreBreakdown } from "../../types/matching";
import { Resource } from "../../types/resource";
import { BuyerRequirement } from "../../types/requirement";
import {
  calculateMaterialScore,
  calculateQuantityScore,
  calculateDistanceScore,
  calculateAvailabilityScore,
  calculateMatchScore,
  buildMatchFactors
} from "./scoring";
import { calculateBusinessValue } from "./value-calculator";
import { estimateDistanceKm, generateId } from "../../lib/utils";

/**
 * Filter resource listings strictly before scoring
 */
export function filterCandidates(
  resources: Resource[],
  requirement: BuyerRequirement
): Resource[] {
  return resources.filter((res) => {
    // Category match
    const categoryMatches =
      res.categoryId === requirement.categoryId ||
      res.category.toLowerCase() === requirement.materialCategory.toLowerCase();

    // Must be available status and have positive inventory
    const isAvailable = res.status === "available" && res.quantityKg > 0;

    return categoryMatches && isAvailable;
  });
}

/**
 * Identify missing verification evidence or test documents
 */
export function checkMissingInformation(resource: Resource): string[] {
  const missing: string[] = [];
  if (resource.conditionStatus === "unknown") {
    missing.push("Laporan kondisi fisik belum diverifikasi");
  }
  if (resource.qualityStatus === "unknown") {
    missing.push("Hasil uji lab kadar air / kontaminan belum dilampirkan");
  }
  if (resource.documentStatus === "unknown") {
    missing.push("Dokumen asal-usul limbah / sertifikasi sirkular belum lengkap");
  }
  return missing;
}

/**
 * Run matching engine for a given buyer requirement against active resource listings
 */
export function runMatching(
  requirement: BuyerRequirement,
  resources: Resource[]
): MatchResponse {
  const candidatesList = filterCandidates(resources, requirement);

  if (candidatesList.length === 0) {
    return {
      requestId: requirement.id,
      recommendedMatch: null,
      candidates: [],
      summary: {
        candidateCount: 0,
        bestScore: 0
      }
    };
  }

  const scoredCandidates: MatchCandidate[] = candidatesList.map((res) => {
    const distanceKm = estimateDistanceKm(res.location || res.city, requirement.location || requirement.city);

    const materialScore = calculateMaterialScore(res.categoryId, requirement.categoryId);
    const quantityScore = calculateQuantityScore(res.quantityKg, requirement.quantityNeededKg);
    const distanceScore = calculateDistanceScore(distanceKm);
    const availabilityScore = calculateAvailabilityScore(res.availableDate, requirement.neededDate);

    const scores: MatchScoreBreakdown = {
      materialScore,
      quantityScore,
      distanceScore,
      availabilityScore,
      matchScore: calculateMatchScore({
        material: materialScore,
        quantity: quantityScore,
        distance: distanceScore,
        availability: availabilityScore
      })
    };

    const factors = buildMatchFactors(res, requirement, distanceKm, scores);
    const missingInformation = checkMissingInformation(res);
    const value = calculateBusinessValue({
      resource: res,
      requirement
    });

    return {
      id: generateId("match"),
      resourceId: res.id,
      demandId: requirement.id,
      resource: res,
      requirement,
      scores,
      factors,
      missingInformation,
      estimatedDistanceKm: distanceKm,
      value,
      status: "potential_match",
      createdAt: new Date().toISOString()
    };
  });

  // Sort descending by matchScore
  scoredCandidates.sort((a, b) => b.scores.matchScore - a.scores.matchScore);

  // Set the top candidate as recommended
  const recommendedMatch = scoredCandidates.length > 0 ? {
    ...scoredCandidates[0],
    status: "recommended" as const
  } : null;

  return {
    requestId: requirement.id,
    recommendedMatch,
    candidates: scoredCandidates,
    summary: {
      candidateCount: scoredCandidates.length,
      bestScore: recommendedMatch ? recommendedMatch.scores.matchScore : 0
    }
  };
}
