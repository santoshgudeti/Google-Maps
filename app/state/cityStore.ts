import { create } from "zustand"

export const PRELOADED_CITIES = [
  { id: "hyd", name: "Hyderabad" },
  { id: "blr", name: "Bengaluru" },
  { id: "chn", name: "Chennai" },
]

interface CityStore {
  selectedCity: (typeof PRELOADED_CITIES)[number] | null
  setSelectedCity: (city: (typeof PRELOADED_CITIES)[number]) => void
}

export const useCityStore = create<CityStore>((set) => ({
  selectedCity: null,
  setSelectedCity: (city) => set({ selectedCity: city }),
}))
