import {
  productColors,
  siteConfig,
  type DeliveryArea,
  type ProductColor,
} from "@/lib/site-config";

export type ColorQuantities = Record<ProductColor, number>;

export type PricingBreakdown = {
  quantity: number;
  subtotal: number;
  shippingFee: number;
  total: number;
  listTotal: number;
  saved: number;
  effectivePricePerPiece: number;
  offerLabel: string;
};

export function clampQuantity(quantity: number, minimum = 1) {
  if (!Number.isFinite(quantity)) return minimum;
  return Math.min(10, Math.max(minimum, Math.floor(quantity)));
}

export function normalizeColorQuantities(
  quantities: Partial<Record<ProductColor, number>>,
): ColorQuantities {
  return productColors.reduce((acc, color) => {
    acc[color] = clampQuantity(Number(quantities[color] ?? 0), 0);
    return acc;
  }, {} as ColorQuantities);
}

export function getTotalColorQuantity(quantities: Partial<Record<ProductColor, number>>) {
  const normalized = normalizeColorQuantities(quantities);
  return productColors.reduce((total, color) => total + normalized[color], 0);
}

export function formatColorSelection(quantities: Partial<Record<ProductColor, number>>) {
  const normalized = normalizeColorQuantities(quantities);
  const selected = productColors
    .filter((color) => normalized[color] > 0)
    .map((color) => `${color} x ${normalized[color]}`);

  return selected.length > 0 ? selected.join(", ") : "No color selected";
}

export function calculatePricing(
  quantity: number,
  deliveryArea: DeliveryArea,
): PricingBreakdown {
  const safeQuantity = clampQuantity(quantity);
  const pairs = Math.floor(safeQuantity / 2);
  const remainder = safeQuantity % 2;
  const subtotal =
    pairs * siteConfig.product.comboOfferPrice +
    remainder * siteConfig.product.singleOfferPrice;
  const shippingFee = siteConfig.product.deliveryFees[deliveryArea];
  const listTotal = safeQuantity * siteConfig.product.actualPrice;
  const saved = listTotal - subtotal;
  const total = subtotal + shippingFee;
  const effectivePricePerPiece = Number((subtotal / safeQuantity).toFixed(2));

  let offerLabel = "Offer price applied";
  if (safeQuantity === 1) {
    offerLabel = "Single-piece offer applied";
  } else if (safeQuantity === 2) {
    offerLabel = "2-piece combo offer applied";
  } else if (pairs > 0 && remainder > 0) {
    offerLabel = `${pairs} combo offer${pairs > 1 ? "s" : ""} + ${remainder} single offer applied`;
  } else if (pairs > 0) {
    offerLabel = `${pairs} combo offer${pairs > 1 ? "s" : ""} applied`;
  }

  return {
    quantity: safeQuantity,
    subtotal,
    shippingFee,
    total,
    listTotal,
    saved,
    effectivePricePerPiece,
    offerLabel,
  };
}

export function calculateColorPricing(
  quantities: Partial<Record<ProductColor, number>>,
  deliveryArea: DeliveryArea,
) {
  const normalized = normalizeColorQuantities(quantities);
  const quantity = getTotalColorQuantity(normalized);
  if (quantity < 1) {
    return {
      colorQuantities: normalized,
      quantity: 0,
      subtotal: 0,
      shippingFee: 0,
      total: 0,
      listTotal: 0,
      saved: 0,
      effectivePricePerPiece: 0,
      offerLabel: "Select at least one color",
    };
  }

  return {
    colorQuantities: normalized,
    ...calculatePricing(quantity, deliveryArea),
  };
}

export function formatCurrency(amount: number) {
  return `NRs ${new Intl.NumberFormat("en-NP", {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount)}`;
}
