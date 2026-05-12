"use client"

import { useRouter } from "next/navigation"

export default function DevicesPage() {
  const router = useRouter()

  const handleBack = () => {
    router.push("/")
  }

  return (
    <div className="animate-in slide-in-from-right duration-200">
      <DevicesContent onBack={handleBack} />
    </div>
  )
}

import { useState, useEffect } from "react"
import { Smartphone } from "lucide-react"

interface Device {
  management_id: string
  brand: string
  model: string
  type: string
  status: string
  daily_rent: number
  remarks: string | null
  groups: { groupId: number; groupName: string }[]
}

function DevicesContent({ onBack }: { onBack: () => void }) {
  const [devices, setDevices] = useState<Device[]>([])
  const [isLoadingDevices, setIsLoadingDevices] = useState(false)
  const [deviceError, setDeviceError] = useState<string>("")

  const fetchDevices = async () => {
    setIsLoadingDevices(true)
    setDeviceError("")
    try {
      const now = new Date()
      const startDate = now.toISOString().split('T')[0]
      const endDate = new Date(now.getTime() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      
      const apiKey = process.env.API_KEY || ''
      
      const response = await fetch('/api/erp/openapi', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'key': apiKey
        },
        body: JSON.stringify({
          action: "findedevices",
          time: Date.now(),
          startDate: startDate,
          endDate: endDate,
          seamlessConnection: true
        })
      })
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const result = await response.json()
      
      if (result.success && result.data) {
        setDevices(result.data)
      } else if (result.code === 200 && result.data) {
        setDevices(result.data)
      } else {
        setDeviceError(result.message || result.msg || "获取设备失败")
      }
    } catch (error) {
      setDeviceError("网络请求失败，请稍后重试")
      console.error('Fetch devices error:', error)
    } finally {
      setIsLoadingDevices(false)
    }
  }

  useEffect(() => {
    fetchDevices()
  }, [])

  return (
    <div className="flex flex-col h-full bg-[#F2F2F7]">
      <div className="flex items-center px-4 h-[44px] bg-white/80 backdrop-blur-xl">
        <button onClick={onBack} className="text-[#007AFF] text-[17px]">返回</button>
        <span className="flex-1 text-center text-[17px] font-semibold text-black">获取设备</span>
        <div className="w-[44px]" />
      </div>
      <div className="flex-1 overflow-y-auto hide-scrollbar">
        <div className="px-4 py-6">
          <div className="flex flex-col items-center mb-6">
            <div className="w-16 h-16 rounded-full bg-[#5856D6] flex items-center justify-center mb-3">
              <Smartphone className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-[20px] font-bold text-black text-center">设备列表</h2>
            <p className="text-[13px] text-[#8E8E93] text-center mt-1">查看和管理您的设备信息</p>
          </div>
          
          <button
            onClick={fetchDevices}
            disabled={isLoadingDevices}
            className="w-full h-[48px] rounded-xl bg-[#5856D6] text-white text-[17px] font-semibold active:bg-[#4a49b8] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isLoadingDevices ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                加载中...
              </>
            ) : (
              <>
                <Smartphone className="w-5 h-5" />
                获取设备
              </>
            )}
          </button>
        </div>
        
        {deviceError && (
          <div className="px-4 mb-4">
            <div className="bg-[#FF3B30]/10 rounded-xl p-4">
              <p className="text-[15px] text-[#FF3B30] text-center">{deviceError}</p>
            </div>
          </div>
        )}
        
        {devices.length > 0 && (
          <div className="px-4 pb-4">
            <p className="text-[13px] text-[#8E8E93] uppercase tracking-wide mb-2 px-1">
              共 {devices.length} 台设备
            </p>
            <div className="space-y-3">
              {devices.map((device, index) => (
                <div key={device.management_id || index} className="bg-white rounded-xl p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-[17px] font-semibold text-black">{device.brand} {device.model}</p>
                      <p className="text-[13px] text-[#8E8E93] mt-0.5">{device.type}</p>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-[12px] font-medium ${
                      device.status === 'available' 
                        ? 'bg-[#34C759]/10 text-[#34C759]' 
                        : device.status === 'rented'
                        ? 'bg-[#FF9500]/10 text-[#FF9500]'
                        : 'bg-[#8E8E93]/10 text-[#8E8E93]'
                    }`}>
                      {device.status === 'available' ? '可租' : device.status === 'rented' ? '已出租' : device.status}
                    </span>
                  </div>
                  <div className="h-[0.5px] bg-[rgba(60,60,67,0.12)] my-2" />
                  <div className="flex justify-between items-center">
                    <p className="text-[13px] text-[#8E8E93]">
                      编号: {device.management_id}
                    </p>
                    <p className="text-[15px] font-semibold text-[#007AFF]">
                      ¥{device.daily_rent}/天
                    </p>
                  </div>
                  {device.groups && device.groups.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {device.groups.map((group) => (
                        <span key={group.groupId} className="px-2 py-0.5 bg-[#F2F2F7] rounded text-[11px] text-[#8E8E93]">
                          {group.groupName}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
        
        {!isLoadingDevices && devices.length === 0 && !deviceError && (
          <div className="px-4 py-8">
            <div className="bg-white rounded-xl p-8 text-center">
              <Smartphone className="w-12 h-12 text-[#C7C7CC] mx-auto mb-3" />
              <p className="text-[15px] text-[#8E8E93]">暂无设备数据</p>
              <p className="text-[13px] text-[#C7C7CC] mt-1">点击上方按钮获取设备列表</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
