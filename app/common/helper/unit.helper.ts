import { Unit } from "@prisma/client";

const CONVERSION_FACTORS: Record<string, number> = {
  // Weight
  "KG-GM": 1000,
  "GM-KG": 0.001,
  // Volume
  "LT-ML": 1000,
  "ML-LT": 0.001,
  // Piece
  "PCS-PCS": 1,
};

/**
 * Converts quantity from one unit to another.
 * If units are not convertible (e.g., KG to LT), returns the original quantity.
 */
export const convertQuantity = (quantity: number, from: Unit, to: Unit): number => {
  if (from === to) return quantity;

  const key = `${from}-${to}`;
  const factor = CONVERSION_FACTORS[key];

  if (factor === undefined) {
    // Non-standard conversion or mismatch (e.g., KG to ML across categories)
    // In a real system, you might throw an error or handle custom conversions.
    return quantity;
  }

  return quantity * factor;
};
