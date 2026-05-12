"use client"

import { Check } from "lucide-react"
import { StatusBar } from "@/components/ios/status-bar"
import { NavBar } from "@/components/ios/nav-bar"
import { StepIndicator } from "@/components/ios/step-indicator"
import type { DouyinUserInfo } from "./douyin-step1"

interface DouyinStep3Props {
  userInfo: DouyinUserInfo
  couponCode: string
  onBack: () => void
  onConfirm: () => void
}

export function DouyinStep3({ userInfo, couponCode, onBack, onConfirm }: DouyinStep3Props) {
  const steps = [
    { label: "填写信息", status: "done" as const },
    { label: "扫码核销", status: "done" as const },
    { label: "确认创建", status: "active" as const },
  ]

  // Mask phone number
  const maskedPhone = userInfo.phone.replace(/(\d{3})\d{4}(\d{4})/, "$1****$2")

  return (
    <div className="flex flex-col h-full bg-[#F2F2F7]">
      
      <NavBar title="抖音核销" showBack onBack={onBack} />
      <StepIndicator steps={steps} />

      <div className="flex-1 overflow-y-auto hide-scrollbar px-4 py-4">
        {/* Success Banner */}
        <div className="bg-[#34C759] rounded-xl p-4 mb-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
            <Check className="w-6 h-6 text-white" strokeWidth={3} />
          </div>
          <div>
            <p className="text-[17px] font-semibold text-white">核销成功</p>
            <p className="text-[13px] text-white/80">{couponCode}</p>
          </div>
        </div>

        {/* Summary Card */}
        <div className="bg-white rounded-xl overflow-hidden">
          <div className="px-4 py-3 flex justify-between items-center">
            <span className="text-[17px] text-[#8E8E93]">姓名</span>
            <span className="text-[17px] text-black">{userInfo.name}</span>
          </div>
          <div className="ml-4 h-[0.5px] bg-[rgba(60,60,67,0.12)]" />

          <div className="px-4 py-3 flex justify-between items-center">
            <span className="text-[17px] text-[#8E8E93]">手机号</span>
            <span className="text-[17px] text-black">{maskedPhone}</span>
          </div>
          <div className="ml-4 h-[0.5px] bg-[rgba(60,60,67,0.12)]" />

          <div className="px-4 py-3 flex justify-between items-center">
            <span className="text-[17px] text-[#8E8E93]">押金</span>
            <span className="text-[17px] text-black">¥{parseFloat(userInfo.deposit).toFixed(2)}</span>
          </div>
          <div className="ml-4 h-[0.5px] bg-[rgba(60,60,67,0.12)]" />

          <div className="px-4 py-3 flex justify-between items-center">
            <span className="text-[17px] text-[#8E8E93]">券码</span>
            <span className="text-[17px] text-black font-mono">{couponCode}</span>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="px-4 pb-8 pt-4 bg-[#F2F2F7]">
        <button
          onClick={onConfirm}
          className="w-full h-[50px] rounded-full text-[17px] font-semibold bg-[#007AFF] text-white active:bg-[#0056b3] transition-all"
        >
          确认创建订单
        </button>
      </div>
    </div>
  )
}
