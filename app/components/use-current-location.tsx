"use client"

import { Button } from "@/components/ui/button"
import { MapPin, Loader2 } from "lucide-react"
import { useState } from "react"
import { useAddressStore } from "@/app/state/addressStore"
import { addressAPI } from "@/app/lib/api-client"

interface UseCurrentLocationProps {
  onLocationFound: () => void
}

export function UseCurrentLocation({ onLocationFound }: UseCurrentLocationProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const { setFormData } = useAddressStore()

  const handleGetLocation = () => {
    setIsLoading(true)
    setError(null)

    if (!navigator.geolocation) {
      setError("Geolocation not supported by your browser")
      setIsLoading(false)
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude
        const lng = position.coords.longitude

        setFormData({ latitude: lat, longitude: lng })

        // Get address from coordinates
        try {
          const geocodeData = await addressAPI.reverseGeocode(lat, lng)
          setFormData({
            fullAddress: geocodeData.formattedAddress,
            pincode: geocodeData.pincode,
            cityName: geocodeData.cityName,
            cityId: geocodeData.cityId,
          })
          onLocationFound()
        } catch (err) {
          console.error("Failed to fetch address:", err)
          setError("Could not fetch address details")
        } finally {
          setIsLoading(false)
        }
      },
      (err) => {
        setError(`Location access denied: ${err.message}`)
        setIsLoading(false)
      },
    )
  }

  return (
    <div className="space-y-2">
      <Button
        type="button"
        onClick={handleGetLocation}
        disabled={isLoading}
        variant="outline"
        className="w-full h-11 rounded-lg bg-transparent"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Fetching location...
          </>
        ) : (
          <>
            <MapPin className="w-4 h-4 mr-2" />
            Use My Current Location
          </>
        )}
      </Button>
      {error && <p className="text-destructive text-sm text-center">{error}</p>}
    </div>
  )
}
