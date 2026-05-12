"use client"

import { useState } from "react"
import { StatusBar } from "@/components/ios/status-bar"
import { NavBar } from "@/components/ios/nav-bar"
import { ScannerViewfinder } from "@/components/ios/scanner-viewfinder"

interface PackageInfo {
  customerName: string
  productName: string
  channel: "xianyu" | "douyin"
  expressNo: string
}

interface ReceivePackageProps {
  onBack: () => void
  onConfirm: () => void
}

export function ReceivePackage({ onBack, onConfirm }: ReceivePackageProps) {
  const [manualInput, setManualInput] = useState("")
  const [packageInfo, setPackageInfo] = useState<PackageInfo | null>(null)
  const [isConfirming, setIsConfirming] = useState(false)

  const mockPackageInfo: PackageInfo = {
    customerName: "张三",
    productName: "索尼 A7M4 全画幅微单相机",
    channel: "xianyu",
    expressNo: "SF1234567890123",
  }

  const handleScan = () => {
    // Simulate scan success
    setPackageInfo(mockPackageInfo)
  }

  const handleManualSearch = () => {
    if (manualInput.trim()) {
      setPackageInfo({
        ...mockPackageInfo,
        expressNo: manualInput.trim(),
      })
    }
  }

  const handleConfirm = () => {
    setIsConfirming(true)
    setTimeout(() => {
      setIsConfirming(false)
      onConfirm()
    }, 1000)
  }

  return (
    <div className="flex flex-col h-full bg-[#F2F2F7]">
      
      <NavBar title="扫码收货" showBack onBack={onBack} />

      <div className="flex-1 overflow-y-auto hide-scrollbar">
        {/* Scanner Area */}
        <ScannerViewfinder onScan={handleScan} />

        {/* Manual Input */}
        <div className="px-4 py-4">
          <div className="flex gap-3">
            <input
              type="text"
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
              placeholder="输入快递单号"
              className="flex-1 h-[44px] px-4 bg-white rounded-lg text-[17px] placeholder:text-[#C7C7CC] outline-none"
            />
            <button
              onClick={handleManualSearch}
              disabled={!manualInput.trim()}
              className={`px-5 h-[44px] rounded-lg text-[17px] font-medium transition-all ${
                manualInput.trim()
                  ? "bg-[#007AFF] text-white active:bg-[#0056b3]"
                  : "bg-[#E5E5EA] text-[#8E8E93]"
              }`}
            >
              查询
            </button>
          </div>
        </div>

        {/* Result Card */}
        {packageInfo && (
          <div className="px-4">
            <div className="bg-white rounded-xl overflow-hidden">
              <div className="px-4 py-3 flex justify-between items-center">
                <span className="text-[17px] text-[#8E8E93]">客户姓名</span>
                <span className="text-[17px] text-black">{packageInfo.customerName}</span>
              </div>
              <div className="ml-4 h-[0.5px] bg-[rgba(60,60,67,0.12)]" />

              <div className="px-4 py-3 flex justify-between items-center">
                <span className="text-[17px] text-[#8E8E93]">租赁产品</span>
                <span className="text-[17px] text-black text-right max-w-[55%]">
                  {packageInfo.productName}
                </span>
              </div>
              <div className="ml-4 h-[0.5px] bg-[rgba(60,60,67,0.12)]" />

              <div className="px-4 py-3 flex justify-between items-center">
                <span className="text-[17px] text-[#8E8E93]">渠道</span>
                <span
                  className={`px-3 py-1 rounded-full text-[13px] font-medium ${
                    packageInfo.channel === "xianyu"
                      ? "bg-[#FF9500] text-white"
                      : "bg-[#FF3B30] text-white"
                  }`}
                >
                  {packageInfo.channel === "xianyu" ? "闲鱼" : "抖音"}
                </span>
              </div>
              <div className="ml-4 h-[0.5px] bg-[rgba(60,60,67,0.12)]" />

              <div className="px-4 py-3 flex justify-between items-center">
                <span className="text-[17px] text-[#8E8E93]">快递单号</span>
                <span className="text-[17px] text-black font-mono">{packageInfo.expressNo}</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Button */}
      {packageInfo && (
        <div className="px-4 pb-8 pt-4 bg-[#F2F2F7]">
          <button
            onClick={handleConfirm}
            disabled={isConfirming}
            className="w-full h-[50px] rounded-full text-[17px] font-semibold bg-[#34C759] text-white active:bg-[#2da547] transition-all"
          >
            {isConfirming ? "处理中..." : "确认收货完成"}
          </button>
        </div>
      )}
    </div>
  )
}
