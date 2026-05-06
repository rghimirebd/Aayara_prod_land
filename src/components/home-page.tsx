"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  Glasses,
  MoveHorizontal,
  Mail,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  SunMedium,
  Star,
  UserRound,
  Weight,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  calculateColorPricing,
  clampQuantity,
  formatColorSelection,
  formatCurrency,
  type ColorQuantities,
} from "@/lib/pricing";
import {
  productColors,
  siteConfig,
  type DeliveryArea,
  type ProductColor,
} from "@/lib/site-config";

const initialColorQuantities: ColorQuantities = {
  Black: 1,
  Blue: 0,
  Brown: 0,
};

function buildCheckoutHref(
  colorQuantities: ColorQuantities,
  deliveryArea: DeliveryArea,
) {
  const pricing = calculateColorPricing(colorQuantities, deliveryArea);
  const params = new URLSearchParams({
    productName: siteConfig.product.name,
    blackQty: String(pricing.colorQuantities.Black),
    blueQty: String(pricing.colorQuantities.Blue),
    brownQty: String(pricing.colorQuantities.Brown),
    colorSummary: formatColorSelection(pricing.colorQuantities),
    quantity: String(pricing.quantity),
    pricePerPiece: String(pricing.effectivePricePerPiece),
    subtotal: String(pricing.subtotal),
    shippingFee: String(pricing.shippingFee),
    totalPrice: String(pricing.total),
    deliveryArea,
  });

  return `/checkout?${params.toString()}`;
}

function ReelEmbed({ url }: { url: string }) {
  const normalizedUrl = url.endsWith("/") ? url : `${url}/`;
  const embedUrl = `${normalizedUrl}embed`;

  return (
    <div className="relative mx-auto w-[260px] rounded-[40px] border border-sky-100 bg-slate-950 p-3 shadow-2xl shadow-sky-100">
      <div className="absolute left-1/2 top-3 h-1.5 w-20 -translate-x-1/2 rounded-full bg-slate-700" />
      <div className="overflow-hidden rounded-[30px] bg-slate-900">
        <iframe
          title="Product reel"
          src={embedUrl}
          className="aspect-[9/16] w-full"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}

const benefitIcons = {
  "UV400 Protection": SunMedium,
  "Rimless Minimalist Design": Glasses,
  "Ultra-Lightweight Build": Weight,
  "Enhanced Peripheral Vision": Eye,
  "Flexible Nose Pads": MoveHorizontal,
  "Unisex Versatile Style": UserRound,
} as const;

export function HomePage() {
  const [activeColor, setActiveColor] = useState<ProductColor>("Black");
  const [activeImage, setActiveImage] = useState(0);
  const [colorQuantities, setColorQuantities] = useState<ColorQuantities>(
    initialColorQuantities,
  );
  const [deliveryArea, setDeliveryArea] = useState<DeliveryArea>("Kathmandu");

  const activeImages = siteConfig.product.colorImages[activeColor];
  const pricing = useMemo(
    () => calculateColorPricing(colorQuantities, deliveryArea),
    [colorQuantities, deliveryArea],
  );
  const checkoutHref = useMemo(
    () => buildCheckoutHref(colorQuantities, deliveryArea),
    [colorQuantities, deliveryArea],
  );
  const colorSummary = formatColorSelection(colorQuantities);

  const moveImage = (direction: -1 | 1) => {
    setActiveImage((current) => {
      const total = activeImages.length;
      return (current + direction + total) % total;
    });
  };

  const updateColorQuantity = (color: ProductColor, nextQuantity: number) => {
    setColorQuantities((current) => ({
      ...current,
      [color]: clampQuantity(nextQuantity, 0),
    }));
  };

  const chooseColor = (color: ProductColor) => {
    setActiveColor(color);
    setActiveImage(0);
  };

  return (
    <main className="pb-16">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(134,214,255,0.35),_transparent_34%),linear-gradient(180deg,#ffffff_0%,#f5fbff_100%)]">
        <div className="container-shell relative grid gap-12 py-8 md:py-10">
          <div className="flex rounded-[32px] border border-sky-100/80 bg-white/85 px-4 py-4 shadow-sm backdrop-blur md:px-6">
            <Image
              src="/branding/aayara-logo.png"
              alt={siteConfig.brandName}
              width={869}
              height={287}
              priority
              className="h-auto w-full max-w-[220px] md:max-w-[320px]"
            />
          </div>

          <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-7">
              <div className="space-y-4">
                <h1 className="max-w-3xl font-display text-4xl leading-none text-balance text-slate-950 md:text-[3.9rem]">
                  {siteConfig.product.name}
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-600 md:text-xl">
                  {siteConfig.product.heroSubheadline}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="#showcase"
                  className="rounded-full bg-sky-600 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-sky-200 hover:-translate-y-0.5 hover:bg-sky-700"
                >
                  Order Now
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-x-10 inset-y-12 rounded-[32px] bg-sky-100 blur-3xl" />
              <div className="section-card relative overflow-hidden rounded-[32px] p-4 md:p-6">
                <div className="rounded-[28px] bg-[linear-gradient(180deg,#eff8ff,#ffffff)]">
                  <Image
                    src={siteConfig.product.lifestyleImage}
                    alt={siteConfig.product.name}
                    width={1000}
                    height={1200}
                    priority
                    className="h-auto w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="showcase" className="container-shell py-16 md:py-24">
        <div className="section-card grid gap-8 rounded-[36px] p-5 md:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-[30px] border border-sky-100 bg-[linear-gradient(180deg,#f6fbff,#eef8ff)] p-4">
              <Image
                src={activeImages[activeImage]}
                alt={`${activeColor} ${siteConfig.product.shortName} preview ${activeImage + 1}`}
                width={1200}
                height={1200}
                className="mx-auto aspect-square w-full max-w-[680px] rounded-[24px] object-cover"
              />
              <button
                type="button"
                aria-label="Previous image"
                onClick={() => moveImage(-1)}
                className="absolute left-5 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-slate-900 shadow-lg hover:bg-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => moveImage(1)}
                className="absolute right-5 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 text-slate-900 shadow-lg hover:bg-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="grid max-w-[66.67%] grid-cols-3 gap-3">
              {activeImages.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  className={cn(
                    "overflow-hidden rounded-2xl border bg-white p-1 shadow-sm",
                    activeImage === index
                      ? "border-sky-400 ring-2 ring-sky-100"
                      : "border-slate-200 hover:border-sky-200",
                  )}
                >
                  <Image
                    src={image}
                    alt={`${activeColor} thumbnail ${index + 1}`}
                    width={240}
                    height={240}
                    className="aspect-square w-full rounded-[14px] object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 rounded-[30px] border border-sky-100 bg-white p-4 shadow-sm md:p-5">
            <div className="space-y-2">
              <p className="text-sm uppercase tracking-[0.3em] text-sky-700">
                3 Color options available
              </p>
              <h2 className="font-display text-4xl text-slate-950 md:text-5xl">
                {siteConfig.product.name}
              </h2>
              <p className="text-base leading-7 text-slate-600">
                Select a color to preview its three images, then choose independent quantities for Black, Blue, and Brown.
              </p>
            </div>

            <div className="grid gap-2.5 sm:grid-cols-3">
              {productColors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => chooseColor(color)}
                  className={cn(
                    "rounded-2xl border px-4 py-3 text-left text-sm font-semibold",
                    activeColor === color
                      ? "border-sky-500 bg-sky-50 text-sky-950"
                      : "border-slate-200 bg-white text-slate-700 hover:border-sky-200",
                  )}
                >
                  {color}
                  <span className="mt-1 block text-xs font-normal text-slate-500">
                    {colorQuantities[color]} selected
                  </span>
                </button>
              ))}
            </div>

            <div className="rounded-[26px] border border-sky-100 bg-[linear-gradient(180deg,#082f49,#0f4c81)] p-4 text-white shadow-lg shadow-sky-100">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-sky-100">Special offer</p>
                  <div className="mt-2 flex flex-wrap items-end gap-3">
                    <span className="text-4xl font-semibold">{formatCurrency(pricing.total)}</span>
                    <span className="text-base text-sky-100/90 line-through">
                      {formatCurrency(pricing.listTotal + pricing.shippingFee)}
                    </span>
                  </div>
                </div>
                <div className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-sky-50">
                  Save {formatCurrency(pricing.saved)}
                </div>
              </div>

              <div className="mt-4 grid gap-3 rounded-[22px] bg-white/8 p-3">
                <div className="grid gap-2.5">
                  <p className="text-sm text-sky-100/85">Choose quantity by color</p>
                  {productColors.map((color) => (
                    <div
                      key={color}
                      className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-white/8 px-3 py-2"
                    >
                      <button
                        type="button"
                        onClick={() => chooseColor(color)}
                        className="text-left text-sm font-semibold text-white"
                      >
                        {color}
                      </button>
                      <div className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 p-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            updateColorQuantity(color, colorQuantities[color] - 1)
                          }
                          className="rounded-full bg-white px-2.5 py-2 text-slate-950"
                        >
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="min-w-8 text-center text-base font-semibold">
                          {colorQuantities[color]}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateColorQuantity(color, colorQuantities[color] + 1)
                          }
                          className="rounded-full bg-white px-2.5 py-2 text-slate-950"
                        >
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <p className="text-sm text-sky-100/85">Delivery area</p>
                  <div className="mt-2 grid gap-2 md:grid-cols-2">
                    {(["Kathmandu", "Outside Kathmandu"] as DeliveryArea[]).map((area) => (
                      <button
                        key={area}
                        type="button"
                        onClick={() => setDeliveryArea(area)}
                        className={cn(
                          "rounded-2xl border px-4 py-3 text-left text-sm",
                          deliveryArea === area
                            ? "border-white bg-white text-slate-950"
                            : "border-white/20 bg-white/8 text-white",
                        )}
                      >
                        <span className="font-semibold">{area}</span>
                        <span className="mt-1 block text-xs opacity-80">
                          {siteConfig.product.deliveryFees[area] === 0
                            ? "Free delivery"
                            : `${formatCurrency(siteConfig.product.deliveryFees[area])} delivery fee`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-2 rounded-[22px] border border-white/10 bg-white/6 p-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span>Color selection</span>
                  <span className="text-right">{colorSummary}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Total quantity</span>
                  <span>{pricing.quantity}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Subtotal</span>
                  <span>{formatCurrency(pricing.subtotal)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Effective price per piece</span>
                  <span>{formatCurrency(pricing.effectivePricePerPiece)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Delivery fee</span>
                  <span>{formatCurrency(pricing.shippingFee)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-white/10 pt-3 text-base font-semibold">
                  <span>Total price</span>
                  <span>{formatCurrency(pricing.total)}</span>
                </div>
                <p className="text-xs text-sky-100/80">{pricing.offerLabel}</p>
              </div>

              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href={checkoutHref}
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 hover:-translate-y-0.5 hover:bg-sky-50"
                >
                  Order Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {siteConfig.product.reels.length > 0 ? (
        <section className="bg-[linear-gradient(180deg,#f8fcff,#eef8ff)] py-16 md:py-24">
          <div className="container-shell space-y-10">
            <div className="max-w-3xl space-y-3">
              <p className="text-sm uppercase tracking-[0.3em] text-sky-700">Product reels</p>
              <h2 className="font-display text-4xl text-slate-950 md:text-5xl">
                See the sunglasses in motion before you order
              </h2>
              <p className="text-base leading-7 text-slate-600">
                Tap the reel to play it in-place.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
              {siteConfig.product.reels.map((reel) => (
                <ReelEmbed key={reel} url={reel} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="container-shell py-16 md:py-24">
        <div className="mx-auto mb-10 max-w-3xl space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-sky-700">Features and benefits</p>
          <h2 className="font-display text-4xl text-slate-950 md:text-5xl">
            Lightweight enough for daily wear, polished enough for every plan
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {siteConfig.benefits.map((benefit) => (
            <div key={benefit.title} className="section-card rounded-[28px] p-6">
              <div className="mb-4 inline-flex rounded-2xl bg-sky-100 p-3 text-sky-800">
                {(() => {
                  const BenefitIcon = benefitIcons[benefit.title as keyof typeof benefitIcons] ?? ShieldCheck;

                  return <BenefitIcon className="h-6 w-6" />;
                })()}
              </div>
              <h3 className="text-xl font-semibold text-slate-950">{benefit.title}</h3>
              <p className="mt-3 text-base leading-7 text-slate-600">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="#showcase"
            className="rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white hover:-translate-y-0.5 hover:bg-slate-800"
          >
            Order Now
          </Link>
        </div>
      </section>

      <section className="bg-slate-950 py-16 text-white md:py-24">
        <div className="container-shell">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm uppercase tracking-[0.3em] text-sky-300">Testimonials</p>
              <h2 className="mt-3 font-display text-4xl md:text-5xl">
                Trusted by customers who wanted style without the heavy frame feel
              </h2>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {siteConfig.testimonials.map((testimonial) => (
              <div
                key={`${testimonial.name}-${testimonial.date}`}
                className="rounded-[28px] border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <div className="flex items-center gap-1 text-amber-300">
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-base leading-8 text-slate-100">
                  &quot;{testimonial.content}&quot;
                </p>
                <div className="mt-6 border-t border-white/10 pt-4 text-sm text-sky-100/85">
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p>
                    {testimonial.location} - {testimonial.variant}
                  </p>
                  <p>{testimonial.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-16 md:py-24">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="space-y-4">
            <p className="text-sm uppercase tracking-[0.3em] text-sky-700">
              Frequently asked questions
            </p>
            <h2 className="font-display text-4xl text-slate-950 md:text-5xl">
              Answers that help customers order with confidence
            </h2>
            <p className="text-base leading-7 text-slate-600">
              Everything below supports a simple Cash on Delivery purchase journey.
            </p>
          </div>
          <div className="space-y-4">
            {siteConfig.faqs.map((faq) => (
              <details key={faq.question} className="section-card group rounded-[24px] p-5">
                <summary className="cursor-pointer list-none text-lg font-semibold text-slate-950">
                  <span className="flex items-center justify-between gap-4">
                    {faq.question}
                    <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-medium text-sky-900 group-open:bg-slate-950 group-open:text-white">
                      <span className="group-open:hidden">Open</span>
                      <span className="hidden group-open:inline">Close</span>
                    </span>
                  </span>
                </summary>
                <p className="mt-4 pr-6 text-base leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell">
        <div className="overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,#082f49,#0f4c81_58%,#38bdf8)] px-6 py-10 text-white shadow-2xl shadow-sky-100 md:px-10 md:py-14">
          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-sky-100">Final call to action</p>
              <h2 className="max-w-2xl font-display text-4xl md:text-5xl">
                Make your order now and we will call you soon to confirm it
              </h2>
              <p className="max-w-2xl text-base leading-7 text-sky-50/90">
                Choose your colors, confirm your delivery area, and complete your Cash on Delivery order in minutes.
              </p>
            </div>

            <div className="rounded-[28px] bg-white/10 p-6 backdrop-blur">
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-4">
                  <span>{siteConfig.product.shortName}</span>
                  <span className="text-right">{colorSummary}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Total quantity</span>
                  <span>{pricing.quantity} pcs</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Delivery area</span>
                  <span>{deliveryArea}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Total payable</span>
                  <span className="text-lg font-semibold">{formatCurrency(pricing.total)}</span>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={checkoutHref}
                  className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 hover:-translate-y-0.5 hover:bg-sky-50"
                >
                  Order Now
                </Link>
              </div>

              <div className="mt-6 grid gap-3 text-sm text-sky-50/90">
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4" />
                  Order confirmation call before dispatch
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4" />
                  Customer order received email included
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
