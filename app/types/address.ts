export type AddressLabel = "HOME" | "WORK" | "OTHER" | "CUSTOM"

export interface City {
  id: string
  name: string
}

export interface Address {
  id: string
  userId: string
  label: AddressLabel
  fullAddress: string
  houseNumber: string
  landmark: string
  cityId: string
  cityName: string
  pincode: string
  latitude: number
  longitude: number
  isDefault: boolean
  isDeleted?: boolean
  createdAt: Date
  updatedAt: Date
}

export interface GeocodeResponse {
  formattedAddress: string
  pincode: string
  cityName: string
  cityId: string
}
