"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, useMemo, useState } from "react";
import {
  ArrowLeft,
  CreditCard,
  LoaderCircle,
  MapPin,
  Minus,
  PackageCheck,
  Plus,
  ShieldCheck,
  Sparkles,
  Truck,
} from "lucide-react";

import {
  calculateColorPricing,
  clampQuantity,
  formatColorSelection,
  formatCurrency,
  getTotalColorQuantity,
  type ColorQuantities,
} from "@/lib/pricing";
import {
  productColors,
  siteConfig,
  type DeliveryArea,
  type ProductColor,
} from "@/lib/site-config";

type FormErrors = Partial<
  Record<
    | "customerName"
    | "phoneNumber"
    | "emailAddress"
    | "exactLocation"
    | "colors"
    | "general",
    string
  >
>;

function parseArea(value: string | null): DeliveryArea {
  return value === "Outside Kathmandu" ? "Outside Kathmandu" : "Kathmandu";
}

function parseNumber(value: string | null, fallback: number) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function parseColorQuantities(searchParams: URLSearchParams): ColorQuantities {
  return {
    Black: clampQuantity(parseNumber(searchParams.get("blackQty"), 1), 0),
    Blue: clampQuantity(parseNumber(searchParams.get("blueQty"), 0), 0),
    Brown: clampQuantity(parseNumber(searchParams.get("brownQty"), 0), 0),
  };
}

export function CheckoutForm() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [exactLocation, setExactLocation] = useState("");
  const [colorQuantities, setColorQuantities] = useState<ColorQuantities>(() =>
    parseColorQuantities(searchParams),
  );
  const [deliveryArea, setDeliveryArea] = useState<DeliveryArea>(
    parseArea(searchParams.get("deliveryArea")),
  );
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const productName = searchParams.get("productName") || siteConfig.product.name;
  const pricing = useMemo(
    () => calculateColorPricing(colorQuantities, deliveryArea),
    [colorQuantities, deliveryArea],
  );
  const colorSummary = formatColorSelection(colorQuantities);
  const inputClassName =
    "rounded-2xl border border-sky-100 bg-white px-4 py-3 text-slate-950 outline-none ring-0 shadow-sm placeholder:text-slate-400 focus:border-sky-400 focus:bg-sky-50/30";

  const updateColorQuantity = (color: ProductColor, nextQuantity: number) => {
    setColorQuantities((current) => ({
      ...current,
      [color]: clampQuantity(nextQuantity, 0),
    }));
  };

  const validate = () => {
    const nextErrors: FormErrors = {};

    if (!customerName.trim()) nextErrors.customerName = "Full name is required.";
    if (!phoneNumber.trim()) nextErrors.phoneNumber = "Phone number is required.";
    if (!emailAddress.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress)) {
      nextErrors.emailAddress = "Please enter a valid email address.";
    }
    if (!exactLocation.trim()) {
      nextErrors.exactLocation = "Exact location is required.";
    }
    if (getTotalColorQuantity(colorQuantities) < 1) {
      nextErrors.colors = "Please choose at least one color quantity.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting || !validate()) return;

    setIsSubmitting(true);
    setErrors({});

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: customerName.trim(),
          phoneNumber: phoneNumber.trim(),
          emailAddress: emailAddress.trim(),
          exactLocation: exactLocation.trim(),
          productName,
          colorQuantities: pricing.colorQuantities,
          colorSummary,
          quantity: pricing.quantity,
          pricePerPiece: pricing.effectivePricePerPiece,
          totalPrice: pricing.total,
          deliveryArea,
          shippingFee: pricing.shippingFee,
        }),
      });

      const result = (await response.json()) as
        | { success: true; redirectUrl: string }
        | { success: false; error?: string };

      if (!response.ok || !result.success) {
        setErrors({
          general:
            result.success === false && result.error
              ? result.error
              : "Something went wrong while submitting your order.",
        });
        return;
      }

      window.localStorage.setItem(
        "latest-order",
        JSON.stringify({
          productName,
          colorSummary,
          quantity: pricing.quantity,
          totalPrice: pricing.total,
          deliveryArea,
        }),
      );

      router.push(result.redirectUrl);
    } catch {
      setErrors({
        general:
          "We could not submit your order right now. Please check your connection and try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="relative overflow-hidden py-10 md:py-16">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(134,214,255,0.24),_transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(8,47,73,0.12),_transparent_28%),linear-gradient(180deg,#f7fbff_0%,#eef7ff_100%)]" />
      <div className="container-shell relative">
        <div className="grid gap-8 lg:grid-cols-[0.88fr_1.12fr]">
          <div className="space-y-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm backdrop-blur hover:border-sky-200 hover:text-sky-700"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>

            <div className="relative overflow-hidden rounded-[34px] border border-sky-900/15 bg-[linear-gradient(180deg,#082f49,#0f4c81)] p-6 text-white shadow-[0_26px_80px_rgba(8,47,73,0.24)] md:p-8">
              <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,_rgba(134,214,255,0.25),_transparent_72%)]" />
              <div className="relative">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-medium text-sky-50">
                  <Sparkles className="h-4 w-4 text-sky-200" />
                  Checkout
                </div>
                <div className="mt-5 space-y-4">
                  <h1 className="font-display text-4xl leading-tight text-white md:text-5xl">
                    Complete your Cash on Delivery order
                  </h1>
                  <p className="max-w-lg text-base leading-7 text-sky-100/90">
                    Review your selected colors, confirm your delivery area, and place your
                    order with the same premium flow as the landing page.
                  </p>
                </div>

                <div className="mt-8 rounded-[28px] border border-white/12 bg-white/8 p-5 backdrop-blur">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.3em] text-sky-100/75">
                        Order summary
                      </p>
                      <h2 className="mt-3 text-2xl font-semibold text-white">{productName}</h2>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-3 text-sky-100">
                      <PackageCheck className="h-6 w-6" />
                    </div>
                  </div>

                  <div className="mt-5 grid gap-3 text-sm text-sky-100/90">
                    <div className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/8 px-4 py-3">
                      <span>Color selection</span>
                      <span className="text-right text-white">{colorSummary}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/8 px-4 py-3">
                      <span>Offer structure</span>
                      <span className="text-right text-white">{pricing.offerLabel}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/8 px-4 py-3">
                      <span>Total quantity</span>
                      <span className="text-white">{pricing.quantity}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/8 px-4 py-3">
                      <span>Price per piece</span>
                      <span className="text-white">
                        {formatCurrency(pricing.effectivePricePerPiece)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/8 px-4 py-3">
                      <span>Delivery fee</span>
                      <span className="text-white">{formatCurrency(pricing.shippingFee)}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-2xl bg-[linear-gradient(90deg,rgba(134,214,255,0.18),rgba(255,255,255,0.12))] px-4 py-3 text-base font-semibold text-white">
                      <span>Total payable</span>
                      <span>{formatCurrency(pricing.total)}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 grid gap-3 md:grid-cols-2">
                  <div className="rounded-[24px] border border-white/12 bg-white/7 p-4 text-sm text-sky-100/90">
                    <p className="flex items-center gap-3 font-medium text-white">
                      <ShieldCheck className="h-4 w-4 text-sky-200" />
                      Payment method
                    </p>
                    <p className="mt-2 leading-6">Cash On Delivery with no online payment step.</p>
                  </div>
                  <div className="rounded-[24px] border border-white/12 bg-white/7 p-4 text-sm text-sky-100/90">
                    <p className="flex items-center gap-3 font-medium text-white">
                      <Truck className="h-4 w-4 text-sky-200" />
                      Delivery note
                    </p>
                    <p className="mt-2 leading-6">
                      Free inside Kathmandu, NRs 120 outside Kathmandu.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="section-card rounded-[34px] border border-white/70 bg-[linear-gradient(180deg,rgba(255,255,255,0.98),rgba(247,251,255,0.95))] p-6 md:p-8"
          >
            <div className="grid gap-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-sky-700">Customer details</p>
                  <h2 className="mt-2 font-display text-3xl text-slate-950 md:text-4xl">
                    Finish your order
                  </h2>
                </div>
                <div className="rounded-2xl border border-sky-100 bg-sky-50 px-4 py-3 text-sm text-sky-900">
                  We will confirm this order by phone before dispatch.
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-slate-900">Full Name</span>
                  <input
                    value={customerName}
                    onChange={(event) => setCustomerName(event.target.value)}
                    className={inputClassName}
                    placeholder="Enter your full name"
                  />
                  {errors.customerName ? (
                    <span className="text-sm text-rose-600">{errors.customerName}</span>
                  ) : null}
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-slate-900">Phone Number</span>
                  <input
                    value={phoneNumber}
                    onChange={(event) => setPhoneNumber(event.target.value)}
                    className={inputClassName}
                    placeholder="Enter your phone number"
                  />
                  {errors.phoneNumber ? (
                    <span className="text-sm text-rose-600">{errors.phoneNumber}</span>
                  ) : null}
                </label>
              </div>

              <div className="grid gap-5 md:grid-cols-[1fr_1.1fr]">
                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-slate-900">Email Address</span>
                  <input
                    type="email"
                    value={emailAddress}
                    onChange={(event) => setEmailAddress(event.target.value)}
                    className={inputClassName}
                    placeholder="Enter your email address"
                  />
                  {errors.emailAddress ? (
                    <span className="text-sm text-rose-600">{errors.emailAddress}</span>
                  ) : null}
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold text-slate-900">Exact Location</span>
                  <textarea
                    value={exactLocation}
                    onChange={(event) => setExactLocation(event.target.value)}
                    className={`${inputClassName} min-h-28`}
                    placeholder="Kindly share your exact location"
                  />
                  {errors.exactLocation ? (
                    <span className="text-sm text-rose-600">{errors.exactLocation}</span>
                  ) : null}
                </label>
              </div>

              <div className="grid gap-5 rounded-[30px] border border-sky-100 bg-[linear-gradient(180deg,#f8fcff,#eff8ff)] p-5 md:p-6">
                <div className="flex items-center gap-3">
                  <div className="rounded-2xl bg-sky-100 p-3 text-sky-800">
                    <CreditCard className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-[0.25em] text-sky-700">
                      Customize your order
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      Update quantities and choose your delivery zone before you submit.
                    </p>
                  </div>
                </div>

                <div className="grid gap-3">
                  <span className="text-sm font-semibold text-slate-900">Product Colors</span>
                  <div className="grid gap-3">
                    {productColors.map((color) => (
                      <div
                        key={color}
                        className="flex items-center justify-between gap-4 rounded-[24px] border border-sky-100 bg-white px-4 py-3 shadow-sm"
                      >
                        <div>
                          <span className="text-sm font-semibold text-slate-900">{color}</span>
                          <span className="mt-1 block text-xs text-slate-500">
                            Adjust quantity for this color
                          </span>
                        </div>
                        <div className="inline-flex items-center gap-3 rounded-full border border-sky-100 bg-sky-50 p-2">
                          <button
                            type="button"
                            onClick={() =>
                              updateColorQuantity(color, colorQuantities[color] - 1)
                            }
                            className="rounded-full bg-white p-2 text-slate-900 shadow-sm hover:bg-sky-50"
                          >
                            <Minus className="h-4 w-4" />
                          </button>
                          <span className="min-w-8 text-center font-semibold text-slate-950">
                            {colorQuantities[color]}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateColorQuantity(color, colorQuantities[color] + 1)
                            }
                            className="rounded-full bg-white p-2 text-slate-900 shadow-sm hover:bg-sky-50"
                          >
                            <Plus className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  {errors.colors ? (
                    <span className="text-sm text-rose-600">{errors.colors}</span>
                  ) : null}
                </div>

                <div className="grid gap-3">
                  <span className="text-sm font-semibold text-slate-900">Delivery Area</span>
                  <div className="grid gap-3 md:grid-cols-2">
                    {(["Kathmandu", "Outside Kathmandu"] as DeliveryArea[]).map((area) => (
                      <button
                        key={area}
                        type="button"
                        onClick={() => setDeliveryArea(area)}
                        className={
                          deliveryArea === area
                            ? "rounded-[24px] border border-sky-500 bg-[linear-gradient(180deg,#0f4c81,#0c3d67)] px-4 py-4 text-left text-sm font-semibold text-white shadow-lg shadow-sky-100"
                            : "rounded-[24px] border border-sky-100 bg-white px-4 py-4 text-left text-sm font-semibold text-slate-700 shadow-sm hover:border-sky-200"
                        }
                      >
                        <span className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          {area}
                        </span>
                        <span
                          className={
                            deliveryArea === area
                              ? "mt-2 block text-xs font-normal text-sky-100"
                              : "mt-2 block text-xs font-normal text-slate-500"
                          }
                        >
                          {siteConfig.product.deliveryFees[area] === 0
                            ? "Free delivery"
                            : `${formatCurrency(siteConfig.product.deliveryFees[area])} delivery fee`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-4 rounded-[28px] border border-slate-200 bg-slate-950 p-5 text-sm text-sky-100 md:p-6">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <span className="text-sm font-semibold text-white">Product Name</span>
                  <span className="text-right">{productName}</span>
                </div>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-semibold text-white">Color Selection</span>
                  <span className="text-right">{colorSummary}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white">Total Quantity</span>
                  <span>{pricing.quantity}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white">Price Per Piece</span>
                  <span>{formatCurrency(pricing.effectivePricePerPiece)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white">Delivery Fee</span>
                  <span>{formatCurrency(pricing.shippingFee)}</span>
                </div>
                <div className="flex items-center justify-between rounded-2xl bg-white/8 px-4 py-3 text-base font-semibold text-white">
                  <span>Total Price</span>
                  <span>{formatCurrency(pricing.total)}</span>
                </div>
              </div>

              {errors.general ? (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {errors.general}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[linear-gradient(180deg,#0f4c81,#082f49)] px-7 py-4 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(15,76,129,0.28)] hover:-translate-y-0.5 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle className="h-4 w-4 animate-spin" />
                    Submitting Order...
                  </>
                ) : (
                  "Place Order Now"
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
