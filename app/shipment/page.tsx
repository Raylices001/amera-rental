"use client"

import { useRouter } from "next/navigation"
import { PendingShipmentList, type Order } from "@/components/screens/pending-shipment-list"

export default function ShipmentPage() {
  const router = useRouter()

  const handleBack = () => {
    router.push("/")
  }

  const handleSelectOrder = (order: Order) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("selectedOrder", JSON.stringify(order))
    }
    router.push("/shipment/upload")
  }

  return (
    <div className="animate-in slide-in-from-right duration-200">
      <PendingShipmentList
        onBack={handleBack}
        onSelectOrder={handleSelectOrder}
      />
    </div>
  )
}
