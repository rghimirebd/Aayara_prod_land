import { z } from "zod";

export const deliveryAreaSchema = z.enum(["Kathmandu", "Outside Kathmandu"]);
export const colorQuantitiesSchema = z
  .object({
    Black: z.number().int().min(0),
    Blue: z.number().int().min(0),
    Brown: z.number().int().min(0),
  })
  .refine(
    (value) => value.Black + value.Blue + value.Brown >= 1,
    "Please select at least one product color.",
  );

export const orderPayloadSchema = z.object({
  customerName: z.string().trim().min(2, "Name is required"),
  phoneNumber: z.string().trim().min(7, "Phone number is required"),
  emailAddress: z.email("Please enter a valid email address"),
  exactLocation: z.string().trim().min(5, "Location is required"),
  productName: z.string().trim().min(2, "Product name is required"),
  colorQuantities: colorQuantitiesSchema,
  colorSummary: z.string().trim().min(2, "Product color selection is required"),
  quantity: z.number().int().min(1, "Quantity must be at least 1"),
  pricePerPiece: z.number().positive("Price per piece must be valid"),
  totalPrice: z.number().positive("Total price must be valid"),
  deliveryArea: deliveryAreaSchema,
  shippingFee: z.number().min(0),
});

export type OrderPayload = z.infer<typeof orderPayloadSchema>;
