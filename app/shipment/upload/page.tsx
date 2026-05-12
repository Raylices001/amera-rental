"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { VideoUpload, type Order } from "@/components/screens/video-upload"

export default function UploadPage() {
  const router = useRouter()
  const [order, setOrder] = useState<Order | null>(null)

  useEffect(() => {
    const stored = localStorage.getItem("selectedOrder")
    if (stored) {
      try {
        setOrder(JSON.parse(stored))
      } catch (e) {
        console.error("Failed to parse order", e)
      }
    }
  }, [])

  const handleBack = () => {
    router.push("/shipment")
  }

  const handleConfirm = () => {
    localStorage.removeItem("selectedOrder")
    router.push("/")
  }

  if (!order) {
    return null
  }

  return (
    <div className="animate-in slide-in-from-right duration-200">
      <VideoUpload
        order={order}
        onBack={handleBack}
        onConfirm={handleConfirm}
      />
    </div>
  )
}
