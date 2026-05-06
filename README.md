# Aayara Collection COD Funnel

This project is a complete Cash on Delivery product funnel built with Next.js App Router and Tailwind CSS for `Dervin Rimless Unisex Sunglasses For Men and Women`.

## Recommended Tech Stack

- Next.js App Router for the landing page, checkout, thank-you page, and server API route
- Tailwind CSS for responsive premium UI styling
- Nodemailer for Gmail or any SMTP-based order emails
- Google Sheets API with a service account for order storage
- Zod for backend order validation

## Order Flow

1. A customer chooses quantity and delivery area on `/`.
2. Product name, quantity, price per piece, delivery fee, and total price are passed to `/checkout`.
3. The customer completes the checkout form and submits the order.
4. `POST /api/order` validates the payload, generates an order ID, adds date and time, stores the order in Google Sheets, sends the business notification email, sends the customer confirmation email, and only then returns success.
5. The customer is redirected to `/thank-you`.

## How Checkout Submission Works

- The checkout form uses a client-side loading state to block duplicate submissions.
- Product fields are auto-filled from the landing page selection.
- Delivery fee is calculated from the selected area:
  - `Kathmandu`: Free
  - `Outside Kathmandu`: `NRs 120`
- The API route validates all required fields again on the server before doing any external integrations.

## How the Google Spreadsheet Connection Works

- The API route uses `GOOGLE_SERVICE_ACCOUNT_EMAIL` and `GOOGLE_PRIVATE_KEY` to authenticate with Google Sheets.
- Orders are appended to `GOOGLE_SHEET_ID` in the tab named by `GOOGLE_SHEET_TAB_NAME`.
- The code checks the header row and writes the expected columns if they are missing.
- Order status defaults to `New Order`.

Expected columns:

- `Order ID`
- `Date & Time`
- `Customer Name`
- `Phone Number`
- `Email Address`
- `Exact Location`
- `Product Name`
- `Quantity`
- `Price Per Piece`
- `Total Price`
- `Payment Method`
- `Order Status`
- `Notes`

Supported order status values:

- `New Order`
- `Order Confirmed`
- `Order Ongoing`
- `Delivered`
- `Cancelled`

## How Email Notifications Work

- Business order email:
  - Sent to `BUSINESS_EMAIL`
  - Subject: `New Product Order Received - [Order ID]`
- Customer confirmation email:
  - Sent to the customer email entered on checkout
  - Subject: `Your Order Has Been Received - [Brand Name]`
- Both emails use server-side SMTP credentials only.
- If email sending fails, the API returns a clear error response.

## Environment Variables You Need Later

Copy `.env.example` to `.env.local` and fill in:

```bash
NEXT_PUBLIC_SITE_URL=
BUSINESS_EMAIL=
EMAIL_FROM=
BRAND_NAME=

GOOGLE_SHEET_ID=
GOOGLE_SHEET_TAB_NAME=
GOOGLE_SERVICE_ACCOUNT_EMAIL=
GOOGLE_PRIVATE_KEY=

SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=

EMAIL_SERVICE_API_KEY=

FRONTEND_URL=
```

Recommended values for Gmail SMTP:

```bash
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=your-gmail@gmail.com
SMTP_PASS=your-app-password
```

## Google Spreadsheet Setup

1. Open your Google Sheet.
2. Rename the tab to `Dervin_Rimless`.
3. Add the header row exactly as listed above.
4. Turn on filters:
   - Select the header row
   - Go to `Data` -> `Create a filter`
5. Add a dropdown for the `Order Status` column:
   - Select the `Order Status` column
   - Go to `Data` -> `Data validation`
   - Choose `Dropdown`
   - Add:
     - `New Order`
     - `Order Confirmed`
     - `Order Ongoing`
     - `Delivered`
     - `Cancelled`
6. Get the Google Sheet ID:
   - Open the sheet URL
   - Copy the value between `/d/` and `/edit`
7. Share the sheet with your service account email:
   - Click `Share`
   - Add `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - Give it Editor access

## How to Test Order Submission Successfully

1. Add all environment variables in `.env.local`.
2. Start the app:

```bash
npm run dev
```

3. Visit [http://localhost:3000](http://localhost:3000).
4. Place a test order from the landing page.
5. Confirm all four outcomes:
   - A new row appears in your Google Sheet
   - Your Gmail receives the business order email
   - The customer test email receives the order confirmation email
   - The browser redirects to `/thank-you`

If one of these fails:

- Check the terminal for the API error message
- Verify Gmail SMTP app password access
- Confirm the Google Sheet was shared with the service account
- Confirm `GOOGLE_PRIVATE_KEY` kept newline characters escaped as `\n` inside `.env.local`

## Deployment on Vercel

1. Push this project to GitHub.
2. Import the repository into Vercel.
3. Add all variables from `.env.example` in the Vercel project settings.
4. Set:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
FRONTEND_URL=https://your-domain.com
```

5. Deploy.

Because the project uses a Next.js API route, it works well on Vercel without a separate backend.

## Local Development

```bash
npm install
npm run dev
```

## Notes

- Product images from `product_images/` were optimized into PNG files under `public/products/`.
- The showcase gallery uses color-aware image sets: 3 black, 3 blue, and 3 brown.
- Customers can order independent quantities for Black, Blue, and Brown in one order.
- The selected color mix is captured in the order notes, business email, customer email, and thank-you page.
- The 10th image with a human model is used as a lifestyle image, while a product-only image is used in the hero.
- The reels section appears only when reel links are present in `src/lib/site-config.ts`.
- Private credentials are never exposed to the frontend.
