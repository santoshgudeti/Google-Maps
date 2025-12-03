import { create } from "zustand"
import type { Address } from "@/app/types/address"

interface AddressFormState {
  fullAddress: string
  houseNumber: string
  landmark: string
  label: "HOME" | "WORK" | "OTHER" | "CUSTOM"
  pincode: string
  latitude: number
  longitude: number
  cityId: string
  cityName: string
}

interface AddressStore {
  formData: AddressFormState
  selectedAddressId: string | null
  addresses: Address[]
  isLoading: boolean
  error: string | null

  setFormData: (data: Partial<AddressFormState>) => void
  resetFormData: () => void
  setSelectedAddressId: (id: string | null) => void
  setAddresses: (addresses: Address[]) => void
  setIsLoading: (loading: boolean) => void
  setError: (error: string | null) => void
}

const initialFormState: AddressFormState = {
  fullAddress: "",
  houseNumber: "",
  landmark: "",
  label: "HOME",
  pincode: "",
  latitude: 0,
  longitude: 0,
  cityId: "",
  cityName: "",
}

export const useAddressStore = create<AddressStore>((set) => ({
  formData: initialFormState,
  selectedAddressId: null,
  addresses: [],
  isLoading: false,
  error: null,

  setFormData: (data) =>
    set((state) => ({
      formData: { ...state.formData, ...data },
    })),

  resetFormData: () => set({ formData: initialFormState }),

  setSelectedAddressId: (id) => set({ selectedAddressId: id }),

  setAddresses: (addresses) => set({ addresses }),

  setIsLoading: (loading) => set({ isLoading: loading }),

  setError: (error) => set({ error }),
}))
