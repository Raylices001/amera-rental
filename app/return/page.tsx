"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { useEffect, useState } from "react"
import { ReturnForm } from "@/components/screens/return-form"

export default function ReturnPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [orderInfo, setOrderInfo] = useState<{ orderNo: string; customerName: string } | null>(null)

  useEffect(() => {
    const orderNo = searchParams.get("orderNo")
    const customerName = searchParams.get("customerName")

    if (orderNo && customerName) {
      setOrderInfo({
        orderNo,
        customerName: decodeURIComponent(customerName)
      })
    }
  }, [searchParams])

  const handleBack = () => {
    router.push("/")
  }

  const handleSubmit = async (expressNo: string) => {
    if (orderInfo) {
      try {
        // 调用接口更新订单归还信息
        const response = await fetch('/api/orders/return', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            orderNo: orderInfo.orderNo,
            expressNo: expressNo,
            returnDate: new Date().toISOString(),
          }),
        })

        if (response.ok) {
          alert('归还信息提交成功！')
          router.push("/")
        } else {
          alert('提交失败，请稍后重试')
        }
      } catch (error) {
        console.error('提交归还信息失败:', error)
        alert('提交失败，请检查网络连接')
      }
    }
  }

  if (!orderInfo) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-white">
        <div className="text-center">
          <h1 className="text-[20px] font-semibold text-black mb-2">无效的二维码</h1>
          <p className="text-[15px] text-[#8E8E93]">请扫描正确的订单二维码</p>
          <button
            onClick={() => router.push("/")}
            className="mt-6 px-6 py-3 bg-[#007AFF] text-white rounded-full text-[17px] font-medium"
          >
            返回首页
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="animate-in slide-in-from-right duration-200">
      <ReturnForm
        orderNo={orderInfo.orderNo}
        customerName={orderInfo.customerName}
        onBack={handleBack}
        onSubmit={handleSubmit}
      />
    </div>
  )
}
