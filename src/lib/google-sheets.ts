import { google } from "googleapis";

const ORDER_COLUMNS = [
  "Order ID",
  "Date & Time",
  "Customer Name",
  "Phone Number",
  "Email Address",
  "Exact Location",
  "Product Name",
  "Quantity",
  "Price Per Piece",
  "Total Price",
  "Payment Method",
  "Order Status",
  "Notes",
] as const;

function getSheetsClient() {
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
  const privateKey = process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!clientEmail || !privateKey) {
    throw new Error(
      "Google Sheets credentials are missing. Add GOOGLE_SERVICE_ACCOUNT_EMAIL and GOOGLE_PRIVATE_KEY.",
    );
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  return google.sheets({ version: "v4", auth });
}

async function ensureHeaders(sheetId: string, tabName: string) {
  const sheets = getSheetsClient();
  const range = `${tabName}!A1:M1`;
  const response = await sheets.spreadsheets.values.get({
    spreadsheetId: sheetId,
    range,
  });

  const firstRow = response.data.values?.[0] ?? [];
  const headersMatch = ORDER_COLUMNS.every((header, index) => firstRow[index] === header);
  if (headersMatch) return;

  await sheets.spreadsheets.values.update({
    spreadsheetId: sheetId,
    range,
    valueInputOption: "RAW",
    requestBody: { values: [ORDER_COLUMNS as unknown as string[]] },
  });
}

export type SheetOrderRow = {
  orderId: string;
  dateTime: string;
  customerName: string;
  phoneNumber: string;
  emailAddress: string;
  exactLocation: string;
  productName: string;
  quantity: number;
  pricePerPiece: number;
  totalPrice: number;
  paymentMethod: string;
  orderStatus: string;
  notes: string;
};

export async function appendOrderToSheet(row: SheetOrderRow) {
  const sheetId = process.env.GOOGLE_SHEET_ID;
  const tabName = process.env.GOOGLE_SHEET_TAB_NAME;

  if (!sheetId || !tabName) {
    throw new Error(
      "Google Sheets configuration is missing. Add GOOGLE_SHEET_ID and GOOGLE_SHEET_TAB_NAME.",
    );
  }

  await ensureHeaders(sheetId, tabName);

  const sheets = getSheetsClient();
  await sheets.spreadsheets.values.append({
    spreadsheetId: sheetId,
    range: `${tabName}!A:M`,
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [
        [
          row.orderId,
          row.dateTime,
          row.customerName,
          row.phoneNumber,
          row.emailAddress,
          row.exactLocation,
          row.productName,
          row.quantity,
          row.pricePerPiece,
          row.totalPrice,
          row.paymentMethod,
          row.orderStatus,
          row.notes,
        ],
      ],
    },
  });
}
