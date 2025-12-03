"use client"

import { useState, useEffect } from "react"
import { useCityStore, PRELOADED_CITIES } from "@/app/state/cityStore"
import { Button } from "@/components/ui/button"
import { MapPin } from "lucide-react"

interface CitySelectorModalProps {
  isOpen: boolean
  onClose: () => void
  onSelectCity: () => void
}

export function CitySelectorModal({ isOpen, onClose, onSelectCity }: CitySelectorModalProps) {
  const { selectedCity, setSelectedCity } = useCityStore()
  const [tempSelectedCity, setTempSelectedCity] = useState(selectedCity)

  useEffect(() => {
    setTempSelectedCity(selectedCity)
  }, [selectedCity, isOpen])

  if (!isOpen) return null

  const handleConfirm = () => {
    if (tempSelectedCity) {
      setSelectedCity(tempSelectedCity)
      onSelectCity()
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end z-50">
      <div className="bg-background w-full rounded-t-3xl p-6 animate-in slide-in-from-bottom">
        <div className="flex items-center gap-2 mb-6">
          <MapPin className="w-5 h-5 text-primary" />
          <h2 className="text-xl font-semibold">Select Your City</h2>
        </div>

        <div className="space-y-3 mb-6">
          {PRELOADED_CITIES.map((city) => (
            <button
              key={city.id}
              onClick={() => setTempSelectedCity(city)}
              className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                tempSelectedCity?.id === city.id
                  ? "border-primary bg-primary/10"
                  : "border-border hover:border-primary/50"
              }`}
            >
              <p className="font-medium">{city.name}</p>
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1 h-12 rounded-lg bg-transparent">
            Cancel
          </Button>
          <Button onClick={handleConfirm} disabled={!tempSelectedCity} className="flex-1 h-12 rounded-lg">
            Confirm
          </Button>
        </div>
      </div>
    </div>
  )
}
