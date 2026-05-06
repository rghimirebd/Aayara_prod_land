import nodemailer from "nodemailer";

import { formatCurrency } from "@/lib/pricing";

type OrderEmailData = {
  brandName: string;
  orderId: string;
  dateTime: string;
  customerName: string;
  phoneNumber: string;
  emailAddress: string;
  exactLocation: string;
  productName: string;
  colorSummary: string;
  quantity: number;
  pricePerPiece: number;
  totalPrice: number;
  paymentMethod: string;
  orderStatus: string;
  supportEmail: string;
  notes: string;
};

function createTransporter() {
  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT || 0);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;

  if (!host || !port || !user || !pass) {
    throw new Error(
      "SMTP configuration is missing. Add SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS.",
    );
  }

  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

function baseStyles() {
  return {
    body: "margin:0;background:#eef6ff;font-family:Arial,sans-serif;color:#111827;",
    card: "max-width:680px;margin:0 auto;background:#ffffff;border-radius:24px;overflow:hidden;border:1px solid #dbeafe;",
    header:
      "padding:28px 32px;background:linear-gradient(135deg,#082f49,#0f4c81 60%,#38bdf8);color:#ffffff;",
    section: "padding:28px 32px;",
    muted: "color:#4b5563;font-size:14px;line-height:1.7;",
    badge:
      "display:inline-block;padding:8px 14px;border-radius:999px;background:#e0f2fe;color:#075985;font-size:12px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;",
    table:
      "width:100%;border-collapse:collapse;border:1px solid #e5e7eb;border-radius:16px;overflow:hidden;",
    td: "padding:12px 14px;border-bottom:1px solid #e5e7eb;font-size:14px;",
  };
}

function buildBusinessEmail(data: OrderEmailData) {
  const s = baseStyles();
  return `
  <div style="${s.body}">
    <div style="padding:28px 12px;">
      <div style="${s.card}">
        <div style="${s.header}">
          <div style="font-size:13px;letter-spacing:.14em;text-transform:uppercase;opacity:.8;">${data.brandName}</div>
          <h1 style="margin:12px 0 8px;font-size:30px;line-height:1.2;">New order received</h1>
          <p style="margin:0;font-size:15px;opacity:.88;">Please review the order details and call the customer soon to confirm this order.</p>
        </div>
        <div style="${s.section}">
          <div style="${s.badge}">${data.orderStatus}</div>
          <p style="margin:18px 0 0;font-size:15px;line-height:1.7;color:#1f2937;">
            Order ID: <strong>${data.orderId}</strong><br/>
            Date &amp; Time: <strong>${data.dateTime}</strong>
          </p>
          <div style="margin-top:22px;padding:18px;border-radius:18px;background:#f0f9ff;border:1px solid #bae6fd;color:#0f172a;font-size:14px;">
            Please call the customer soon to confirm this order.
          </div>
        </div>
        <div style="${s.section};padding-top:0;">
          <h2 style="margin:0 0 12px;font-size:20px;color:#082f49;">Customer details</h2>
          <table style="${s.table}">
            <tr><td style="${s.td};font-weight:700;">Customer Name</td><td style="${s.td}">${data.customerName}</td></tr>
            <tr><td style="${s.td};font-weight:700;">Phone Number</td><td style="${s.td}">${data.phoneNumber}</td></tr>
            <tr><td style="${s.td};font-weight:700;">Email Address</td><td style="${s.td}">${data.emailAddress}</td></tr>
            <tr><td style="${s.td};font-weight:700;border-bottom:none;">Exact Location</td><td style="${s.td};border-bottom:none;">${data.exactLocation}</td></tr>
          </table>
        </div>
        <div style="${s.section};padding-top:0;">
          <h2 style="margin:0 0 12px;font-size:20px;color:#082f49;">Product details</h2>
          <table style="${s.table}">
            <tr><td style="${s.td};font-weight:700;">Product Name</td><td style="${s.td}">${data.productName}</td></tr>
            <tr><td style="${s.td};font-weight:700;">Color Selection</td><td style="${s.td}">${data.colorSummary}</td></tr>
            <tr><td style="${s.td};font-weight:700;">Quantity</td><td style="${s.td}">${data.quantity}</td></tr>
            <tr><td style="${s.td};font-weight:700;">Price Per Piece</td><td style="${s.td}">${formatCurrency(data.pricePerPiece)}</td></tr>
            <tr><td style="${s.td};font-weight:700;border-bottom:none;">Total Price</td><td style="${s.td};border-bottom:none;">${formatCurrency(data.totalPrice)}</td></tr>
          </table>
        </div>
        <div style="${s.section};padding-top:0;">
          <h2 style="margin:0 0 12px;font-size:20px;color:#082f49;">Payment details</h2>
          <table style="${s.table}">
            <tr><td style="${s.td};font-weight:700;">Payment Method</td><td style="${s.td}">${data.paymentMethod}</td></tr>
            <tr><td style="${s.td};font-weight:700;">Order Status</td><td style="${s.td}">${data.orderStatus}</td></tr>
            <tr><td style="${s.td};font-weight:700;border-bottom:none;">Notes</td><td style="${s.td};border-bottom:none;">${data.notes || "-"}</td></tr>
          </table>
        </div>
      </div>
    </div>
  </div>`;
}

function buildCustomerEmail(data: OrderEmailData) {
  const s = baseStyles();
  return `
  <div style="${s.body}">
    <div style="padding:28px 12px;">
      <div style="${s.card}">
        <div style="${s.header}">
          <div style="font-size:13px;letter-spacing:.14em;text-transform:uppercase;opacity:.8;">${data.brandName}</div>
          <h1 style="margin:12px 0 8px;font-size:30px;line-height:1.2;">Thank you for your order</h1>
          <p style="margin:0;font-size:15px;opacity:.88;">We have received your order successfully and our team will contact you soon.</p>
        </div>
        <div style="${s.section}">
          <p style="margin:0 0 16px;font-size:15px;line-height:1.8;color:#1f2937;">
            Hi ${data.customerName},<br/><br/>
            Thank you for your order. We have received your order successfully.
          </p>
          <div style="${s.badge}">Cash On Delivery</div>
          <table style="${s.table};margin-top:18px;">
            <tr><td style="${s.td};font-weight:700;">Order ID</td><td style="${s.td}">${data.orderId}</td></tr>
            <tr><td style="${s.td};font-weight:700;">Product</td><td style="${s.td}">${data.productName}</td></tr>
            <tr><td style="${s.td};font-weight:700;">Color Selection</td><td style="${s.td}">${data.colorSummary}</td></tr>
            <tr><td style="${s.td};font-weight:700;">Quantity</td><td style="${s.td}">${data.quantity}</td></tr>
            <tr><td style="${s.td};font-weight:700;">Total Price</td><td style="${s.td}">${formatCurrency(data.totalPrice)}</td></tr>
            <tr><td style="${s.td};font-weight:700;border-bottom:none;">Payment Method</td><td style="${s.td};border-bottom:none;">${data.paymentMethod}</td></tr>
          </table>
          <div style="margin-top:20px;padding:18px;border-radius:18px;background:#f8fafc;border:1px solid #e5e7eb;color:#0f172a;font-size:14px;line-height:1.7;">
            Our sales representative will call you soon to confirm your order.
          </div>
          <p style="margin:18px 0 0;${s.muted}">
            For any questions, reply to <a href="mailto:${data.supportEmail}" style="color:#0f4c81;text-decoration:none;font-weight:700;">${data.supportEmail}</a>.
          </p>
          <p style="margin:22px 0 0;font-size:15px;line-height:1.8;color:#1f2937;">
            Thank you,<br/>
            <strong>${data.brandName}</strong>
          </p>
        </div>
      </div>
    </div>
  </div>`;
}

export async function sendOrderEmails(data: OrderEmailData) {
  const transporter = createTransporter();
  const emailFrom = process.env.EMAIL_FROM;
  const businessEmail = process.env.BUSINESS_EMAIL;

  if (!emailFrom || !businessEmail) {
    throw new Error("EMAIL_FROM and BUSINESS_EMAIL must be configured.");
  }

  await transporter.verify();

  await transporter.sendMail({
    from: emailFrom,
    to: businessEmail,
    replyTo: data.supportEmail,
    subject: `New Product Order Received - ${data.orderId}`,
    html: buildBusinessEmail(data),
  });

  await transporter.sendMail({
    from: emailFrom,
    to: data.emailAddress,
    replyTo: data.supportEmail,
    subject: `Your Order Has Been Received - ${data.brandName}`,
    html: buildCustomerEmail(data),
  });
}
