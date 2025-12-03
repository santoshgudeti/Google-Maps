"use client"

import { useCallback, useRef, useState } from "react"
import { StandaloneSearchBox } from "@react-google-maps/api"
import { useAddressStore } from "@/app/state/addressStore"
import { Search, Loader2 } from "lucide-react"
import { addressAPI } from "@/app/lib/api-client"
import { useGoogleMaps } from "@/app/components/google-maps-loader"
import type { google } from "google-maps"

interface AddressSearchProps {
  onAddressSelect: (lat: number, lng: number) => void
}

export function AddressSearch({ onAddressSelect }: AddressSearchProps) {
  const searchBoxRef = useRef<google.maps.places.SearchBox | null>(null)
  const [isReverseGeocoding, setIsReverseGeocoding] = useState(false)
  const { formData, setFormData } = useAddressStore()

  const { isLoaded } = useGoogleMaps()

  const handlePlacesChanged = useCallback(async () => {
    if (!searchBoxRef.current) return

    const places = searchBoxRef.current.getPlaces()
    if (!places || places.length === 0) return

    const place = places[0]

    if (!place.geometry?.location) return

    const lat = place.geometry.location.lat()
    const lng = place.geometry.location.lng()

    // Extract address components
    let houseNumber = ""
    let streetAddress = ""
    let pincode = ""
    
    if (place.address_components) {
      for (const component of place.address_components) {
        const types = component.types
        
        if (types.includes("street_number")) {
          houseNumber = component.long_name
        } else if (types.includes("route")) {
          streetAddress = component.long_name
        } else if (types.includes("postal_code")) {
          pincode = component.long_name
        }
      }
    }

    // Update form with selected address details
    setFormData({
      fullAddress: place.formatted_address || "",
      houseNumber: houseNumber,
      landmark: "", // Will be entered by user
      latitude: lat,
      longitude: lng,
      pincode: pincode
    })

    onAddressSelect(lat, lng)

    // Attempt reverse geocoding for additional pincode and city details
    setIsReverseGeocoding(true)
    try {
      const geocodeData = await addressAPI.reverseGeocode(lat, lng)
      setFormData({
        pincode: geocodeData.pincode || pincode, // Prefer reverse geocoded pincode if available
        cityName: geocodeData.cityName,
        cityId: geocodeData.cityId,
      })
    } catch (error) {
      console.error("Reverse geocoding failed:", error)
      // Fallback - user can manually enter pincode
    } finally {
      setIsReverseGeocoding(false)
    }
  }, [setFormData, onAddressSelect])

  if (!isLoaded) {
    return (
      <div className="p-4 bg-muted rounded-lg flex items-center gap-2">
        <Loader2 className="w-4 h-4 animate-spin" />
        <span className="text-sm text-muted-foreground">Loading address search...</span>
      </div>
    )
  }

  return (
    <div className="relative">
      <StandaloneSearchBox onLoad={(ref) => (searchBoxRef.current = ref)} onPlacesChanged={handlePlacesChanged}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
          <input
            type="text"
            placeholder="Search address..."
            className="w-full pl-10 pr-4 py-3 border border-input rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {isReverseGeocoding && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 animate-spin text-primary" />
          )}
        </div>
      </StandaloneSearchBox>
    </div>
  )
}
