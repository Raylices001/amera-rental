"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { DouyinStep3, type DouyinUserInfo } from "@/components/screens/douyin-step3"

export default function DouyinConfirmPage() {
  const router = useRouter()
  const [userInfo, setUserInfo] = useState<DouyinUserInfo | null>(null)
  const [couponCode, setCouponCode] = useState<string>("")

  useEffect(() => {
    const storedUserInfo = localStorage.getItem("douyinUserInfo")
    const storedCouponCode = localStorage.getItem("couponCode")

    if (storedUserInfo) {
      try {
        setUserInfo(JSON.parse(storedUserInfo))
      } catch (e) {
        console.error("Failed to parse userInfo", e)
      }
    }
    if (storedCouponCode) {
      setCouponCode(storedCouponCode)
    }
  }, [])

  const handleBack = () => {
    router.push("/douyin/scan")
  }

  const handleConfirm = () => {
    localStorage.removeItem("douyinUserInfo")
    localStorage.removeItem("couponCode")
    router.push("/")
  }

  if (!userInfo) {
    return null
  }

  return (
    <div className="animate-in slide-in-from-right duration-200">
      <DouyinStep3
        userInfo={userInfo}
        couponCode={couponCode}
        onBack={handleBack}
        onConfirm={handleConfirm}
      />
    </div>
  )
}
