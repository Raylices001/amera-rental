"use client"

import { useRouter } from "next/navigation"
import { ReceivePackage } from "@/components/screens/receive-package"

export default function ReceivePage() {
  const router = useRouter()

  const handleBack = () => {
    router.push("/")
  }

  const handleConfirm = () => {
    router.push("/")
  }

  return (
    <div className="animate-in slide-in-from-right duration-200">
      <ReceivePackage
        onBack={handleBack}
        onConfirm={handleConfirm}
      />
    </div>
  )
}
