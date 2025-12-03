"use client"

import { useState, useEffect } from "react"
import type { Address } from "@/app/types/address"
import { Button } from "@/components/ui/button"
import { MapPin, Trash2, Edit2, Star, Loader2 } from "lucide-react"
import { addressAPI } from "@/app/lib/api-client"

interface SavedAddressesListProps {
  onEdit?: (address: Address) => void
  onRefresh?: () => void
}

export function SavedAddressesList({ onEdit, onRefresh }: SavedAddressesListProps) {
  const [addresses, setAddresses] = useState<Address[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    fetchAddresses()
  }, [])

  const fetchAddresses = async () => {
    try {
      setIsLoading(true)
      const data = await addressAPI.getAddresses()
      setAddresses(data.filter((a) => !a.isDeleted))
    } catch (error) {
      console.error("Failed to fetch addresses:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this address?")) return

    setDeletingId(id)
    try {
      await addressAPI.deleteAddress(id)
      setAddresses(addresses.filter((a) => a.id !== id))
      onRefresh?.()
    } catch (error) {
      console.error("Failed to delete address:", error)
      alert("Failed to delete address")
    } finally {
      setDeletingId(null)
    }
  }

  const handleSetDefault = async (id: string) => {
    try {
      await addressAPI.setDefaultAddress(id)
      setAddresses(
        addresses.map((a) => ({
          ...a,
          isDefault: a.id === id,
        })),
      )
      onRefresh?.()
    } catch (error) {
      console.error("Failed to set default address:", error)
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-6 h-6 animate-spin text-primary" />
      </div>
    )
  }

  if (addresses.length === 0) {
    return (
      <div className="text-center py-12">
        <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-50" />
        <p className="text-muted-foreground">No addresses saved yet</p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {addresses.map((address) => (
        <div
          key={address.id}
          className={`p-4 rounded-lg border-2 transition-all ${
            address.isDefault ? "border-primary bg-primary/5" : "border-border hover:border-primary/50"
          }`}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="inline-block px-2 py-1 bg-primary/10 text-primary text-xs font-semibold rounded">
                  {address.label}
                </span>
                {address.isDefault && <Star className="w-4 h-4 fill-accent text-accent" />}
              </div>
              <p className="text-sm text-foreground mt-2 truncate">{address.houseNumber}</p>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{address.fullAddress}</p>
              {address.landmark && <p className="text-xs text-muted-foreground mt-1">📍 {address.landmark}</p>}
              <p className="text-xs text-muted-foreground mt-1">
                {address.cityName} - {address.pincode}
              </p>
            </div>

            <div className="flex gap-2 flex-shrink-0">
              {!address.isDefault && (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleSetDefault(address.id)}
                  className="px-2 h-8 rounded"
                  title="Set as default"
                >
                  <Star className="w-4 h-4" />
                </Button>
              )}
              {onEdit && (
                <Button size="sm" variant="outline" onClick={() => onEdit(address)} className="px-2 h-8 rounded">
                  <Edit2 className="w-4 h-4" />
                </Button>
              )}
              <Button
                size="sm"
                variant="outline"
                onClick={() => handleDelete(address.id)}
                disabled={deletingId === address.id}
                className="px-2 h-8 rounded text-destructive hover:text-destructive"
              >
                {deletingId === address.id ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Trash2 className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
