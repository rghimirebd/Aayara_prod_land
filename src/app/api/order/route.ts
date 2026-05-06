import { NextRequest, NextResponse } from "next/server";

import { sendOrderEmails } from "@/lib/email";
import { appendOrderToSheet } from "@/lib/google-sheets";
import { orderPayloadSchema } from "@/lib/order-schema";
import { siteConfig } from "@/lib/site-config";
import { generateOrderId, getDateTimeLabel } from "@/lib/utils";

function originAllowed(request: NextRequest) {
  const frontendUrl = process.env.FRONTEND_URL;
  const origin = request.headers.get("origin");

  if (!frontendUrl || !origin) return true;

  try {
    return new URL(origin).origin === new URL(frontendUrl).origin;
  } catch {
    return false;
  }
}

export async function POST(request: NextRequest) {
  if (!originAllowed(request)) {
    return NextResponse.json(
      { success: false, error: "This request origin is not allowed." },
      { status: 403 },
    );
  }

  try {
    const body = await request.json();
    const parsed = orderPayloadSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { success: false, error: firstIssue?.message || "Invalid order data." },
        { status: 400 },
      );
    }

    const order = parsed.data;
    const orderId = generateOrderId();
    const dateTime = getDateTimeLabel(new Date());
    const paymentMethod = "Cash On Delivery";
    const orderStatus = "New Order";
    const notes = `Color Selection: ${order.colorSummary}; Delivery Area: ${order.deliveryArea}; Shipping Fee: ${order.shippingFee}`;

    await appendOrderToSheet({
      orderId,
      dateTime,
      customerName: order.customerName,
      phoneNumber: order.phoneNumber,
      emailAddress: order.emailAddress,
      exactLocation: order.exactLocation,
      productName: order.productName,
      quantity: order.quantity,
      pricePerPiece: order.pricePerPiece,
      totalPrice: order.totalPrice,
      paymentMethod,
      orderStatus,
      notes,
    });

    await sendOrderEmails({
      brandName: process.env.BRAND_NAME || siteConfig.brandName,
      orderId,
      dateTime,
      customerName: order.customerName,
      phoneNumber: order.phoneNumber,
      emailAddress: order.emailAddress,
      exactLocation: order.exactLocation,
      productName: order.productName,
      colorSummary: order.colorSummary,
      quantity: order.quantity,
      pricePerPiece: order.pricePerPiece,
      totalPrice: order.totalPrice,
      paymentMethod,
      orderStatus,
      supportEmail: process.env.BUSINESS_EMAIL || siteConfig.businessEmail,
      notes,
    });

    const thankYouParams = new URLSearchParams({
      orderId,
      productName: order.productName,
      colorSummary: order.colorSummary,
      quantity: String(order.quantity),
      totalPrice: String(order.totalPrice),
    });

    return NextResponse.json({
      success: true,
      redirectUrl: `/thank-you?${thankYouParams.toString()}`,
    });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Order submission failed unexpectedly.";

    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
