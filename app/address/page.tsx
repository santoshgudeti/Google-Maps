"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useCityStore } from "@/app/state/cityStore"
import { useAddressStore } from "@/app/state/addressStore"
import { CitySelectorModal } from "@/app/components/city-selector-modal"
import { AddressSearch } from "@/app/components/address-search"
import { MapWithMarker } from "@/app/components/map-with-marker"
import { AddressForm } from "@/app/components/address-form"
import { UseCurrentLocation } from "@/app/components/use-current-location"
import { addressAPI } from "@/app/lib/api-client"
import { ChevronRight, MapPin } from "lucide-react"

export default function AddressPage() {
  const router = useRouter()
  const { selectedCity, setSelectedCity } = useCityStore()
  const { formData, setFormData, resetFormData, setIsLoading, isLoading } = useAddressStore()
  const [isCitySelectorOpen, setIsCitySelectorOpen] = useState(false)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    // Open city selector if no city is selected
    if (!selectedCity) {
      setIsCitySelectorOpen(true)
    }
  }, [selectedCity])

  const handleCitySelect = () => {
    setShowForm(false)
    resetFormData()
    if (selectedCity) {
      setFormData({
        cityId: selectedCity.id,
        cityName: selectedCity.name,
      })
    }
  }

  const handleAddressSelect = (lat: number, lng: number) => {
    // Ensure the map updates with the new location
    setFormData({ 
      latitude: lat, 
      longitude: lng 
    })
    setShowForm(true)
  }

  const handleCurrentLocationFound = () => {
    // For current location, coordinates are already set in the store
    setShowForm(true)
  }

  const handleFormSubmit = async (data: any) => {
    setIsLoading(true)
    try {
      const savedAddress = await addressAPI.createAddress(data)
      console.log("Address saved:", savedAddress)

      // Reset form
      resetFormData()
      setShowForm(false)

      // Show success message and navigate to manage
      setTimeout(() => {
        router.push("/address/manage")
      }, 1000)
    } catch (error) {
      console.error("Failed to save address:", error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card">
      <CitySelectorModal
        isOpen={isCitySelectorOpen}
        onClose={() => setIsCitySelectorOpen(false)}
        onSelectCity={handleCitySelect}
      />

      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Select Location</h1>
            <p className="text-sm text-muted-foreground mt-1">Add your delivery address</p>
          </div>
          {selectedCity && (
            <button
              onClick={() => setIsCitySelectorOpen(true)}
              className="px-4 py-2 rounded-lg bg-primary/10 text-primary text-sm font-medium hover:bg-primary/20 transition-colors"
            >
              {selectedCity.name}
            </button>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {selectedCity ? (
          <div className="space-y-8">
            {/* Search Section */}
            <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                Search Your Address
              </h2>
              <AddressSearch onAddressSelect={handleAddressSelect} />
            </div>

            {/* Current Location */}
            <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
              <h3 className="text-sm font-semibold text-muted-foreground mb-4">OR</h3>
              <UseCurrentLocation onLocationFound={handleCurrentLocationFound} />
            </div>

            {/* Map Section */}
            {formData.latitude && formData.longitude && (
              <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
                <h2 className="text-lg font-semibold mb-4">Adjust Your Location</h2>
                <p className="text-sm text-muted-foreground mb-4">Drag the marker to fine-tune your address</p>
                <MapWithMarker cityId={selectedCity.id} />
              </div>
            )}

            {/* Address Form */}
            {showForm && (formData.latitude || formData.fullAddress) && (
              <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
                <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                  <ChevronRight className="w-5 h-5 text-primary" />
                  Complete Your Address
                </h2>
                <AddressForm onSubmit={handleFormSubmit} isLoading={isLoading} />
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16">
            <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">Please select a city to continue</p>
          </div>
        )}
      </div>
    </div>
  )
}
