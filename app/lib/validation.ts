import { z } from "zod"

export const addressFormSchema = z.object({
  fullAddress: z.string().min(5, "Address must be at least 5 characters"),
  houseNumber: z.string().min(1, "House number/flat is required"),
  landmark: z.string().optional().default(""),
  label: z.enum(["HOME", "WORK", "OTHER", "CUSTOM"]),
  cityId: z.string().min(1, "City is required"),
  cityName: z.string().min(1, "City name is required"),
  pincode: z.string().regex(/^\d{6}$/, "Pincode must be exactly 6 digits"),
  latitude: z.number(),
  longitude: z.number(),
})

export type AddressFormData = z.infer<typeof addressFormSchema>

export const reverseGeocodeSchema = z.object({
  latitude: z.number(),
  longitude: z.number(),
})
