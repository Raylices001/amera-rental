"use client"

import { useState } from "react"
import { Camera } from "lucide-react"
import { StatusBar } from "@/components/ios/status-bar"

interface ReturnFormProps {
  orderNo?: string
  customerName?: string
  onBack?: () => void
  onSubmit: (expressNo: string) => void
}

export function ReturnForm({ 
  orderNo = "XY20240601001", 
  customerName = "张三",
  onBack,
  onSubmit 
}: ReturnFormProps) {
  const [expressNo, setExpressNo] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = () => {
    if (expressNo.trim()) {
      setIsSubmitting(true)
      setTimeout(() => {
        setIsSubmitting(false)
        onSubmit(expressNo.trim())
      }, 1000)
    }
  }

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-1 overflow-y-auto hide-scrollbar px-6 pt-4 pb-8">
        <div className="text-center mt-6 mb-8">
          <h1 className="text-[28px] font-bold text-black">归还设备</h1>
          <p className="text-[15px] text-[#8E8E93] mt-2">
            请填写您的快递单号，以便我们及时为您办理退还手续
          </p>
        </div>

        {/* Order Info Banner */}
        <div className="bg-[#EBF5FF] rounded-xl p-4 mb-6">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-[15px] text-[#007AFF]">订单号</span>
              <span className="text-[15px] text-[#007AFF] font-medium">{orderNo}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[15px] text-[#007AFF]">客户姓名</span>
              <span className="text-[15px] text-[#007AFF] font-medium">{customerName}</span>
            </div>
          </div>
        </div>

        {/* Express Number Input */}
        <div className="mb-8">
          <label className="block text-[17px] font-medium text-black mb-3">
            快递单号
          </label>
          <input
            type="text"
            value={expressNo}
            onChange={(e) => setExpressNo(e.target.value)}
            placeholder="请输入寄回快递单号"
            className="w-full h-[52px] px-4 bg-[#F2F2F7] rounded-xl text-[17px] placeholder:text-[#C7C7CC] outline-none focus:ring-2 focus:ring-[#007AFF] transition-all"
          />
          <p className="text-[13px] text-[#8E8E93] mt-2">
            请确认快递单号正确，以便我们追踪您的包裹
          </p>
        </div>
      </div>

      {/* Bottom Button */}
      <div className="px-6 pb-10 pt-4 bg-white">
        <button
          onClick={handleSubmit}
          disabled={!expressNo.trim() || isSubmitting}
          className={`w-full h-[52px] rounded-full text-[17px] font-semibold transition-all ${
            expressNo.trim() && !isSubmitting
              ? "bg-[#007AFF] text-white active:bg-[#0056b3]"
              : "bg-[#E5E5EA] text-[#8E8E93]"
          }`}
        >
          {isSubmitting ? "提交中..." : "提交归还信息"}
        </button>
      </div>
    </div>
  )
}
