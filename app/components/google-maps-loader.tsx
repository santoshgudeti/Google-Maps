"use client"

import { useLoadScript } from "@react-google-maps/api"

// This component ensures Google Maps script is loaded only once
// and can be shared across multiple components
export function useGoogleMaps() {
  const { isLoaded, loadError } = useLoadScript({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_KEY || "",
    libraries: ["places"],
  })

  return { isLoaded, loadError }
}