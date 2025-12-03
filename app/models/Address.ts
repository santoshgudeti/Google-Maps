import mongoose, { type Document, type Model } from "mongoose"

export interface IAddress extends Document {
  userId: string
  label: "HOME" | "WORK" | "OTHER" | "CUSTOM"
  fullAddress: string
  houseNumber: string
  landmark: string
  cityId: string
  cityName: string
  pincode: string
  latitude: number
  longitude: number
  isDefault: boolean
  isDeleted: boolean
  createdAt: Date
  updatedAt: Date
}

const addressSchema = new mongoose.Schema<IAddress>(
  {
    userId: {
      type: String,
      required: true,
      index: true,
    },
    label: {
      type: String,
      enum: ["HOME", "WORK", "OTHER", "CUSTOM"],
      required: true,
    },
    fullAddress: {
      type: String,
      required: true,
    },
    houseNumber: {
      type: String,
      required: true,
    },
    landmark: {
      type: String,
      default: "",
    },
    cityId: {
      type: String,
      required: true,
    },
    cityName: {
      type: String,
      required: true,
    },
    pincode: {
      type: String,
      required: true,
      match: /^\d{6}$/,
    },
    latitude: {
      type: Number,
      required: true,
    },
    longitude: {
      type: Number,
      required: true,
    },
    isDefault: {
      type: Boolean,
      default: false,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
)

const Address: Model<IAddress> = mongoose.models.Address || mongoose.model<IAddress>("Address", addressSchema)

export default Address
