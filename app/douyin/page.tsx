"use client"

import { useRouter } from "next/navigation"
import { DouyinStep1, type DouyinUserInfo } from "@/components/screens/douyin-step1"

export default function DouyinPage() {
  const router = useRouter()

  const handleBack = () => {
    router.push("/")
  }

  const handleNext = (userInfo: DouyinUserInfo) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("douyinUserInfo", JSON.stringify(userInfo))
    }
    router.push("/douyin/scan")
  }

  return (
    <div className="animate-in slide-in-from-right duration-200">
      <DouyinStep1
        onBack={handleBack}
        onNext={handleNext}
      />
    </div>
  )
}
