"use client"

import { useRouter } from "next/navigation"
import { DouyinStep2 } from "@/components/screens/douyin-step2"

export default function DouyinScanPage() {
  const router = useRouter()

  const handleBack = () => {
    router.push("/douyin")
  }

  const handleScanSuccess = (code: string) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("couponCode", code)
    }
    router.push("/douyin/confirm")
  }

  return (
    <div className="animate-in slide-in-from-right duration-200">
      <DouyinStep2
        onBack={handleBack}
        onScanSuccess={handleScanSuccess}
      />
    </div>
  )
}
