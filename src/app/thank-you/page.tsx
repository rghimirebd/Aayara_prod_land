import Link from "next/link";

import { formatCurrency } from "@/lib/pricing";

type ThankYouPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function readValue(value: string | string[] | undefined, fallback: string) {
  if (Array.isArray(value)) return value[0] ?? fallback;
  return value ?? fallback;
}

export default async function ThankYouPage({ searchParams }: ThankYouPageProps) {
  const params = await searchParams;
  const productName = readValue(params.productName, "Your order");
  const colorSummary = readValue(params.colorSummary, "Your selected color");
  const quantity = Number(readValue(params.quantity, "1"));
  const totalPrice = Number(readValue(params.totalPrice, "0"));

  return (
    <main className="container-shell py-12 md:py-20">
      <div className="section-card mx-auto max-w-3xl rounded-[36px] p-8 text-center md:p-12">
        <div className="mx-auto inline-flex rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-800">
          Cash On Delivery Confirmed
        </div>
        <h1 className="mt-5 font-display text-5xl text-slate-950 md:text-6xl">
          Thank you for your order!
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-7 text-slate-600">
          Our sales representative will call you soon to confirm your order.
        </p>

        <div className="mt-8 grid gap-4 rounded-[28px] border border-sky-100 bg-[linear-gradient(180deg,#f7fbff,#ffffff)] p-6 text-left">
          <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3">
            <span className="text-sm font-semibold text-slate-900">Product ordered</span>
            <span className="text-sm text-slate-600">{productName}</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3">
            <span className="text-sm font-semibold text-slate-900">Quantity</span>
            <span className="text-sm text-slate-600">{quantity}</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3">
            <span className="text-sm font-semibold text-slate-900">Color selection</span>
            <span className="text-sm text-slate-600">{colorSummary}</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3">
            <span className="text-sm font-semibold text-slate-900">Total price</span>
            <span className="text-sm text-slate-600">{formatCurrency(totalPrice)}</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-white px-4 py-3">
            <span className="text-sm font-semibold text-slate-900">Payment method</span>
            <span className="text-sm text-slate-600">Cash On Delivery</span>
          </div>
        </div>

        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-slate-950 px-7 py-4 text-sm font-semibold text-white hover:-translate-y-0.5 hover:bg-slate-800"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
