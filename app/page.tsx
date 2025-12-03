"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { MapPin, ArrowRight } from "lucide-react"

export default function Home() {
  const router = useRouter()

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-background to-secondary/20">
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-12">
        {/* Hero Content */}
        <div className="max-w-lg text-center space-y-8">
          <div className="space-y-4">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/20 mb-4">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              <span className="text-foreground">Location & Address</span>
              <span className="block text-primary mt-2">Selection Module</span>
            </h1>
          </div>

          <p className="text-lg text-muted-foreground leading-relaxed">
            Select your city, search for your address on the map, and save it for quick access. Manage multiple delivery
            addresses effortlessly.
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 gap-4 py-8">
            <div className="flex items-center gap-3 text-left">
              <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
              <p className="text-sm text-foreground">Select from multiple cities</p>
            </div>
            <div className="flex items-center gap-3 text-left">
              <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
              <p className="text-sm text-foreground">Search with Google Places autocomplete</p>
            </div>
            <div className="flex items-center gap-3 text-left">
              <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
              <p className="text-sm text-foreground">Drag marker to adjust location</p>
            </div>
            <div className="flex items-center gap-3 text-left">
              <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
              <p className="text-sm text-foreground">Manage and set default address</p>
            </div>
          </div>

          {/* CTA Button */}
          <Button
            onClick={() => router.push("/address")}
            size="lg"
            className="w-full h-12 rounded-lg text-base font-semibold gap-2 shadow-lg hover:shadow-xl transition-shadow"
          >
            Get Started
            <ArrowRight className="w-5 h-5" />
          </Button>

          {/* Browse Saved */}
          <Button
            onClick={() => router.push("/address/manage")}
            variant="outline"
            className="w-full h-11 rounded-lg font-medium"
          >
            View Saved Addresses
          </Button>
        </div>
      </div>
    </div>
  )
}
