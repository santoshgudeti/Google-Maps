"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useCityStore } from "@/app/state/cityStore"
import { useAddressStore } from "@/app/state/addressStore"
import { SavedAddressesList } from "@/app/components/saved-addresses-list"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Plus } from "lucide-react"

export default function ManageAddressPage() {
  const router = useRouter()
  const { selectedCity } = useCityStore()
  const { addresses, setAddresses } = useAddressStore()

  useEffect(() => {
    if (!selectedCity) {
      router.push("/address")
    }
  }, [selectedCity, router])

  const handleRefresh = () => {
    // Trigger refresh in SavedAddressesList component
    window.location.reload()
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-card">
      {/* Header */}
      <div className="bg-white border-b border-border sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={() => router.back()} className="p-2 hover:bg-muted rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-foreground">Saved Addresses</h1>
              <p className="text-sm text-muted-foreground mt-1">Manage your delivery addresses</p>
            </div>
          </div>
          <Button onClick={() => router.push("/address")} className="gap-2 rounded-lg h-10">
            <Plus className="w-4 h-4" />
            Add New
          </Button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg border border-border p-6 shadow-sm">
          <SavedAddressesList onRefresh={handleRefresh} />
        </div>
      </div>
    </div>
  )
}
