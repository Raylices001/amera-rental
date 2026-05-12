"use client"

import { useState } from "react"
import { StatusBar } from "@/components/ios/status-bar"
import { NavBar } from "@/components/ios/nav-bar"
import { StepIndicator } from "@/components/ios/step-indicator"
import { ScannerViewfinder } from "@/components/ios/scanner-viewfinder"

interface DouyinStep2Props {
  onBack: () => void
  onScanSuccess: (couponCode: string) => void
}

export function DouyinStep2({ onBack, onScanSuccess }: DouyinStep2Props) {
  const [showManualInput, setShowManualInput] = useState(false)
  const [manualCode, setManualCode] = useState("")

  const steps = [
    { label: "填写信息", status: "done" as const },
    { label: "扫码核销", status: "active" as const },
    { label: "确认创建", status: "pending" as const },
  ]

  const handleScan = () => {
    // Simulate scan success
    const mockCouponCode = "DY20240601XXXX"
    onScanSuccess(mockCouponCode)
  }

  const handleManualSubmit = () => {
    if (manualCode.trim()) {
      onScanSuccess(manualCode.trim())
    }
  }

  return (
    <div className="flex flex-col h-full bg-[#F2F2F7]">
      
      <NavBar title="抖音核销" showBack onBack={onBack} />
      <StepIndicator steps={steps} />

      <div className="flex-1 flex flex-col">
        {/* Scanner Area */}
        <ScannerViewfinder onScan={handleScan} />

        {/* Instructions */}
        <div className="flex-1 flex flex-col items-center px-4 pt-6">
          <p className="text-[17px] text-[#8E8E93] text-center">
            请让用户出示抖音券码
          </p>

          {!showManualInput ? (
            <button
              onClick={() => setShowManualInput(true)}
              className="mt-6 px-6 h-[44px] border-2 border-[#007AFF] rounded-full text-[17px] text-[#007AFF] font-medium active:bg-[#007AFF]/10 transition-colors"
            >
              手动输入券码
            </button>
          ) : (
            <div className="w-full mt-6 bg-white rounded-xl p-4">
              <input
                type="text"
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value)}
                placeholder="请输入券码"
                className="w-full h-[44px] px-4 bg-[#F2F2F7] rounded-lg text-[17px] placeholder:text-[#C7C7CC] outline-none"
                autoFocus
              />
              <button
                onClick={handleManualSubmit}
                disabled={!manualCode.trim()}
                className={`w-full h-[44px] mt-3 rounded-full text-[17px] font-semibold transition-all ${
                  manualCode.trim()
                    ? "bg-[#007AFF] text-white active:bg-[#0056b3]"
                    : "bg-[#E5E5EA] text-[#8E8E93]"
                }`}
              >
                确认
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
