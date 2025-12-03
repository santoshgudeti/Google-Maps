"use client"

import type React from "react"

import { useState } from "react"
import { useAddressStore } from "@/app/state/addressStore"
import { useCityStore } from "@/app/state/cityStore"
import { Button } from "@/components/ui/button"
import { addressFormSchema } from "@/app/lib/validation"
import { Loader2 } from "lucide-react"

interface AddressFormProps {
  onSubmit: (data: any) => Promise<void>
  isLoading?: boolean
}

export function AddressForm({ onSubmit, isLoading = false }: AddressFormProps) {
  const { formData, setFormData } = useAddressStore()
  const { selectedCity } = useCityStore()
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData({ [name]: value })
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    // Validate form
    const validationData = {
      ...formData,
      cityId: formData.cityId || selectedCity?.id || "",
      cityName: formData.cityName || selectedCity?.name || "",
    }

    const result = addressFormSchema.safeParse(validationData)

    if (!result.success) {
      const newErrors: Record<string, string> = {}
      result.error.errors.forEach((err) => {
        newErrors[err.path[0] as string] = err.message
      })
      setErrors(newErrors)
      return
    }

    try {
      await onSubmit(result.data)
    } catch (error) {
      console.error("Form submission error:", error)
      setErrors({
        submit: error instanceof Error ? error.message : "Failed to save address",
      })
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Full Address */}
      <div>
        <label className="block text-sm font-medium mb-2">Address</label>
        <textarea
          name="fullAddress"
          value={formData.fullAddress}
          onChange={handleInputChange}
          placeholder="Enter your full address"
          className="w-full px-4 py-3 border border-input rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary resize-none h-20"
        />
        {errors.fullAddress && <p className="text-destructive text-sm mt-1">{errors.fullAddress}</p>}
      </div>

      {/* House Number */}
      <div>
        <label className="block text-sm font-medium mb-2">House Number / Flat No.</label>
        <input
          type="text"
          name="houseNumber"
          value={formData.houseNumber}
          onChange={handleInputChange}
          placeholder="e.g., 123, Apt 4B"
          className="w-full px-4 py-3 border border-input rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary"
        />
        {errors.houseNumber && <p className="text-destructive text-sm mt-1">{errors.houseNumber}</p>}
      </div>

      {/* Landmark */}
      <div>
        <label className="block text-sm font-medium mb-2">Landmark (Optional)</label>
        <input
          type="text"
          name="landmark"
          value={formData.landmark}
          onChange={handleInputChange}
          placeholder="e.g., Near Central Park"
          className="w-full px-4 py-3 border border-input rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Pincode */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Pincode</label>
          <input
            type="text"
            name="pincode"
            value={formData.pincode}
            onChange={handleInputChange}
            placeholder="6 digits"
            maxLength={6}
            className="w-full px-4 py-3 border border-input rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary"
          />
          {errors.pincode && <p className="text-destructive text-sm mt-1">{errors.pincode}</p>}
        </div>

        {/* Label */}
        <div>
          <label className="block text-sm font-medium mb-2">Label</label>
          <select
            name="label"
            value={formData.label}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-input rounded-lg bg-input focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="HOME">Home</option>
            <option value="WORK">Work</option>
            <option value="OTHER">Other</option>
            <option value="CUSTOM">Custom</option>
          </select>
        </div>
      </div>

      {/* City Display */}
      <div>
        <label className="block text-sm font-medium mb-2">City</label>
        <input
          type="text"
          value={formData.cityName || selectedCity?.name || ""}
          disabled
          className="w-full px-4 py-3 border border-input rounded-lg bg-muted text-muted-foreground"
        />
      </div>

      {errors.submit && (
        <div className="bg-destructive/10 border border-destructive text-destructive p-3 rounded-lg text-sm">
          {errors.submit}
        </div>
      )}

      <Button type="submit" disabled={isLoading} className="w-full h-12 rounded-lg font-medium">
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            Saving...
          </>
        ) : (
          "Save Address"
        )}
      </Button>
    </form>
  )
}
