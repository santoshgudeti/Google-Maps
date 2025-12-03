"use client"

import { GoogleMap, Marker } from "@react-google-maps/api"
import { useAddressStore } from "@/app/state/addressStore"
import { addressAPI } from "@/app/lib/api-client"
import { useState, useCallback } from "react"
import { Loader2 } from "lucide-react"
import { useGoogleMaps } from "@/app/components/google-maps-loader"
import type { google } from "google-maps"

const DEFAULT_COORDINATES = {
  hyderabad: { lat: 17.385, lng: 78.4867 },
  bengaluru: { lat: 12.9716, lng: 77.5946 },
  chennai: { lat: 13.0827, lng: 80.2707 },
}

interface MapWithMarkerProps {
  cityId?: string
}

export function MapWithMarker({ cityId = "hyd" }: MapWithMarkerProps) {
  const [isReverseGeocoding, setIsReverseGeocoding] = useState(false)
  const { formData, setFormData } = useAddressStore()

  const { isLoaded } = useGoogleMaps()

  const defaultLocation =
    DEFAULT_COORDINATES[cityId as keyof typeof DEFAULT_COORDINATES] || DEFAULT_COORDINATES.hyderabad

  const markerLocation = {
    lat: formData.latitude || defaultLocation.lat,
    lng: formData.longitude || defaultLocation.lng,
  }

  // Update map center when formData changes
  const mapCenter = {
    lat: formData.latitude || defaultLocation.lat,
    lng: formData.longitude || defaultLocation.lng,
  }

  const handleMarkerDragEnd = useCallback(
    async (e: google.maps.MapMouseEvent) => {
      if (!e.latLng) return

      const lat = e.latLng.lat()
      const lng = e.latLng.lng()

      setFormData({ latitude: lat, longitude: lng })

      // Call reverse geocoding API
      setIsReverseGeocoding(true)
      try {
        const geocodeData = await addressAPI.reverseGeocode(lat, lng)
        setFormData({
          fullAddress: geocodeData.formattedAddress,
          pincode: geocodeData.pincode,
          cityName: geocodeData.cityName,
          cityId: geocodeData.cityId,
        })
      } catch (error) {
        console.error("Reverse geocoding failed:", error)
      } finally {
        setIsReverseGeocoding(false)
      }
    },
    [setFormData],
  )

  if (!isLoaded) {
    return (
      <div className="w-full h-96 bg-muted rounded-lg flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="relative w-full h-96 rounded-lg overflow-hidden border border-border">
      <GoogleMap
        zoom={15}
        center={mapCenter} // Use dynamic center based on selected location
        mapContainerClassName="w-full h-full"
        options={{
          disableDefaultUI: true,
          zoomControl: true,
          clickableIcons: false,
        }}
      >
        <Marker position={markerLocation} draggable onDragEnd={handleMarkerDragEnd} title="Drag to select location" />
      </GoogleMap>

      {/* Pin indicator at center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-3xl">📍</div>
      </div>

      {isReverseGeocoding && (
        <div className="absolute top-4 right-4 bg-background/90 backdrop-blur px-3 py-2 rounded-lg flex items-center gap-2">
          <Loader2 className="w-4 h-4 animate-spin text-primary" />
          <span className="text-sm font-medium">Fetching address...</span>
        </div>
      )}
    </div>
  )
}
