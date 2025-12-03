import axios from "axios"
import type { Address } from "@/app/types/address"

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
})

// Add request interceptor for logging
apiClient.interceptors.request.use(
  (config) => {
    console.log("API Request:", config.method?.toUpperCase(), config.url)
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Add response interceptor for logging
apiClient.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    console.log("API Error:", error.response?.status, error.response?.data)
    return Promise.reject(error)
  }
)

export const addressAPI = {
  // Get all addresses for user
  getAddresses: async () => {
    const response = await apiClient.get<Address[]>("/api/user/addresses")
    return response.data
  },

  // Create new address
  createAddress: async (data: any) => {
    const response = await apiClient.post<Address>("/api/user/addresses", data)
    return response.data
  },

  // Update address
  updateAddress: async (id: string, data: any) => {
    const response = await apiClient.put<Address>(`/api/user/addresses/${id}`, data)
    return response.data
  },

  // Delete address
  deleteAddress: async (id: string) => {
    await apiClient.delete(`/api/user/addresses/${id}`)
  },

  // Set default address
  setDefaultAddress: async (id: string) => {
    const response = await apiClient.put<Address>(`/api/user/addresses/${id}/default`)
    return response.data
  },

  // Reverse geocode coordinates
  reverseGeocode: async (latitude: number, longitude: number) => {
    const response = await apiClient.post("/api/geocode/reverse", {
      latitude,
      longitude,
    })
    return response.data
  },
}