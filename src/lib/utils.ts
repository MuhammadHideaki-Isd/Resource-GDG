/**
 * Format currency to Indonesian Rupiah (IDR)
 */
export function formatIDR(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return "Rp0";
  }
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0
  }).format(amount);
}

/**
 * Format weight in kilograms
 */
export function formatKg(kg: number | null | undefined): string {
  if (kg === null || kg === undefined || isNaN(kg)) {
    return "0 kg";
  }
  return `${new Intl.NumberFormat("id-ID").format(kg)} kg`;
}

/**
 * Format general numbers with thousand separators
 */
export function formatNumber(val: number | null | undefined): string {
  if (val === null || val === undefined || isNaN(val)) {
    return "0";
  }
  return new Intl.NumberFormat("id-ID").format(val);
}

/**
 * Format date to Indonesian format (e.g., 25 Okt 2026)
 */
export function formatDate(dateString: string | null | undefined): string {
  if (!dateString) return "-";
  try {
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return dateString;
    return new Intl.DateTimeFormat("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(d);
  } catch {
    return dateString;
  }
}

/**
 * Calculate realistic road distance in km between two regional locations in Solo Raya / Central Java
 * As documented in PRD & demo scenario: Sukoharjo <-> Surakarta is ~14-15 km.
 */
export function estimateDistanceKm(originCityOrLoc: string, destCityOrLoc: string): number {
  const o = (originCityOrLoc || "").toLowerCase();
  const d = (destCityOrLoc || "").toLowerCase();

  if (o.includes("sukoharjo") && d.includes("surakarta") || o.includes("surakarta") && d.includes("sukoharjo")) {
    return 14;
  }
  if (o.includes("sukoharjo") && d.includes("sukoharjo")) {
    return 5;
  }
  if (o.includes("surakarta") && d.includes("surakarta")) {
    return 6;
  }
  if (o.includes("karanganyar") || d.includes("karanganyar")) {
    return 18;
  }
  if (o.includes("boyolali") || d.includes("boyolali")) {
    return 24;
  }
  if (o.includes("klaten") || d.includes("klaten")) {
    return 28;
  }
  return 15; // default regional fallback
}

/**
 * Generate unique ID
 */
export function generateId(prefix: string = "id"): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).substring(2, 6)}`;
}
