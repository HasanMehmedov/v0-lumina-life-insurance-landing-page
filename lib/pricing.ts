// Lumina Life Insurance - Pricing Configuration & Calculation

export const PRICING_CONFIG = {
  BASE_PRICE: 20,        // $20 base monthly premium
  PER_100K: 10,          // $10 per $100k of coverage
  MIN_COVERAGE: 100000,  // $100k minimum
  MAX_COVERAGE: 1000000, // $1M maximum
  STEP: 100000,          // $100k increments
  DEFAULT_COVERAGE: 100000, // Default selection
} as const;

/**
 * Calculates the monthly premium based on coverage amount
 * Formula: $20 base + ($10 × (coverage / 100,000))
 */
export function calculateMonthlyPremium(coverage: number): number {
  const units = coverage / 100000;
  return PRICING_CONFIG.BASE_PRICE + (units * PRICING_CONFIG.PER_100K);
}

/**
 * Calculates the annual premium (monthly × 12)
 */
export function calculateAnnualPremium(coverage: number): number {
  return calculateMonthlyPremium(coverage) * 12;
}

/**
 * Formats coverage amount as currency string
 * e.g., 500000 → "$500,000"
 */
export function formatCoverage(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats price as monthly rate
 * e.g., 30 → "$30/mo"
 */
export function formatMonthlyPrice(price: number): string {
  return `$${price}/mo`;
}

/**
 * Gets coverage tier label
 * e.g., 500000 → "$500K"
 */
export function getCoverageLabel(amount: number): string {
  if (amount >= 1000000) {
    return `$${amount / 1000000}M`;
  }
  return `$${amount / 1000}K`;
}
