"use client"

import { useState } from "react"
import { StatusBar } from "@/components/ios/status-bar"
import { NavBar } from "@/components/ios/nav-bar"
import { StepIndicator } from "@/components/ios/step-indicator"

interface DouyinUserInfo {
  name: string
  phone: string
  deposit: string
}

interface DouyinStep1Props {
  onBack: () => void
  onNext: (userInfo: DouyinUserInfo) => void
}

export function DouyinStep1({ onBack, onNext }: DouyinStep1Props) {
  const [name, setName] = useState("")
  const [phone, setPhone] = useState("")
  const [deposit, setDeposit] = useState("")

  const isValid = name.trim() && phone.trim() && deposit.trim()

  const steps = [
    { label: "填写信息", status: "active" as const },
    { label: "扫码核销", status: "pending" as const },
    { label: "确认创建", status: "pending" as const },
  ]

  const handleNext = () => {
    if (isValid) {
      onNext({ name, phone, deposit })
    }
  }

  return (
    <div className="flex flex-col h-full bg-[#F2F2F7]">
      
      <NavBar title="抖音核销" showBack onBack={onBack} />
      <StepIndicator steps={steps} />

      <div className="flex-1 overflow-y-auto hide-scrollbar px-4 py-4">
        {/* Form Card */}
        <div className="bg-white rounded-xl overflow-hidden">
          {/* Name Field */}
          <div className="px-4 py-3">
            <div className="flex items-center">
              <label className="w-20 text-[17px] text-black">姓名</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="请输入客户姓名"
                className="flex-1 text-[17px] text-black placeholder:text-[#C7C7CC] outline-none bg-transparent"
              />
            </div>
          </div>
          <div className="ml-4 h-[0.5px] bg-[rgba(60,60,67,0.12)]" />

          {/* Phone Field */}
          <div className="px-4 py-3">
            <div className="flex items-center">
              <label className="w-20 text-[17px] text-black">手机号</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="请输入手机号"
                className="flex-1 text-[17px] text-black placeholder:text-[#C7C7CC] outline-none bg-transparent"
              />
            </div>
          </div>
          <div className="ml-4 h-[0.5px] bg-[rgba(60,60,67,0.12)]" />

          {/* Deposit Field */}
          <div className="px-4 py-3">
            <div className="flex items-center">
              <label className="w-20 text-[17px] text-black">押金金额</label>
              <div className="flex-1 flex items-center">
                <span className="text-[17px] text-[#8E8E93] mr-1">¥</span>
                <input
                  type="number"
                  value={deposit}
                  onChange={(e) => setDeposit(e.target.value)}
                  placeholder="请输入押金金额"
                  className="flex-1 text-[17px] text-black placeholder:text-[#C7C7CC] outline-none bg-transparent"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="px-4 pb-8 pt-4 bg-[#F2F2F7]">
        <button
          onClick={handleNext}
          disabled={!isValid}
          className={`w-full h-[50px] rounded-full text-[17px] font-semibold transition-all ${
            isValid
              ? "bg-[#007AFF] text-white active:bg-[#0056b3]"
              : "bg-[#E5E5EA] text-[#8E8E93]"
          }`}
        >
          下一步
        </button>
      </div>
    </div>
  )
}

export type { DouyinUserInfo }
