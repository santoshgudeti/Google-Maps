import { type NextRequest, NextResponse } from "next/server"
import { reverseGeocodeSchema } from "@/app/lib/validation"

// City boundaries for reverse geocoding
const CITY_GEOCODES = {
  hyd: {
    name: "Hyderabad",
    bounds: { minLat: 17.2, maxLat: 17.7, minLng: 78.3, maxLng: 78.7 },
  },
  blr: {
    name: "Bengaluru",
    bounds: { minLat: 12.7, maxLat: 13.3, minLng: 77.3, maxLng: 77.9 },
  },
  chn: {
    name: "Chennai",
    bounds: { minLat: 12.7, maxLat: 13.3, minLng: 79.7, maxLng: 80.3 },
  },
}

function determineCityFromCoordinates(lat: number, lng: number) {
  for (const [id, city] of Object.entries(CITY_GEOCODES)) {
    const bounds = city.bounds
    if (lat >= bounds.minLat && lat <= bounds.maxLat && lng >= bounds.minLng && lng <= bounds.maxLng) {
      return { cityId: id, cityName: city.name }
    }
  }
  return { cityId: "hyd", cityName: "Hyderabad" }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()

    const validation = reverseGeocodeSchema.safeParse(body)
    if (!validation.success) {
      return NextResponse.json({ error: "Invalid coordinates" }, { status: 400 })
    }

    const { latitude, longitude } = validation.data
    const googleGeocodingKey = process.env.GOOGLE_GEOCODING_KEY

    let formattedAddress = ""
    let pincode = ""

    // Use Google Geocoding API if available
    if (googleGeocodingKey) {
      try {
        const response = await fetch(
          `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${googleGeocodingKey}`,
        )
        const data = await response.json()

        if (data.results && data.results.length > 0) {
          formattedAddress = data.results[0].formatted_address

          // Extract pincode from address components
          const postalCodeComponent = data.results[0].address_components.find((component: any) =>
            component.types.includes("postal_code"),
          )
          if (postalCodeComponent) {
            pincode = postalCodeComponent.long_name
          }
        }
      } catch (error) {
        console.error("Google Geocoding API error:", error)
      }
    }

    // Fallback values
    if (!formattedAddress) {
      formattedAddress = `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`
    }
    if (!pincode) {
      pincode = "500001" // Default pincode
    }

    // Determine city from coordinates
    const { cityId, cityName } = determineCityFromCoordinates(latitude, longitude)

    return NextResponse.json({
      formattedAddress,
      pincode,
      cityId,
      cityName,
    })
  } catch (error) {
    console.error("POST /api/geocode/reverse error:", error)
    return NextResponse.json({ error: "Failed to reverse geocode" }, { status: 500 })
  }
}
