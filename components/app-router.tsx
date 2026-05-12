"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Package, Camera, QrCode, RotateCcw, Truck, ChevronRight, Check } from "lucide-react"

type Screen =
  | "home"
  | "pending-shipment"
  | "video-upload"
  | "douyin-step1"
  | "douyin-step2"
  | "douyin-step3"
  | "receive-package"
  | "return-form"
  | "fetch-device"
  | "success"

interface MenuItem {
  id: Screen
  icon: React.ReactNode
  title: string
  subtitle: string
  color: string
}

export function AppRouter() {
  const router = useRouter()
  const [successMessage, setSuccessMessage] = useState<string>("")

  const menuItems: MenuItem[] = [
    {
      id: "pending-shipment",
      icon: <Package className="w-6 h-6" />,
      title: "待发货订单",
      subtitle: "闲鱼渠道 · 上传验机视频",
      color: "#FF9500",
    },
    {
      id: "douyin-step1",
      icon: <QrCode className="w-6 h-6" />,
      title: "抖音核销",
      subtitle: "抖音渠道 · 券码核销创建订单",
      color: "#FF3B30",
    },
    {
      id: "receive-package",
      icon: <Truck className="w-6 h-6" />,
      title: "扫码收货",
      subtitle: "全渠道 · 扫描快递条码收货",
      color: "#34C759",
    },
    {
      id: "return-form",
      icon: <RotateCcw className="w-6 h-6" />,
      title: "归还设备",
      subtitle: "客户端 · 填写归还快递单号",
      color: "#007AFF",
    },
    {
      id: "fetch-device",
      icon: <Camera className="w-6 h-6" />,
      title: "获取设备",
      subtitle: "设备管理 · 查看和获取设备信息",
      color: "#5856D6",
    },
  ]

  const showSuccess = (message: string) => {
    setSuccessMessage(message)
  }

  const goHome = () => {
    setSuccessMessage("")
    router.push("/")
  }

  function getRouteForScreen(screen: Screen): string {
    switch (screen) {
      case "pending-shipment": return "/shipment"
      case "douyin-step1": return "/douyin"
      case "receive-package": return "/receive"
      case "return-form": return "/return"
      case "fetch-device": return "/devices"
      default: return "/"
    }
  }

  if (successMessage) {
    return (
      <div className="flex flex-col h-full bg-[#F2F2F7]">
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <div className="w-20 h-20 rounded-full bg-[#34C759] flex items-center justify-center mb-6">
            <Check className="w-10 h-10 text-white" strokeWidth={3} />
          </div>
          <h2 className="text-[22px] font-bold text-black text-center">{successMessage}</h2>
          <button
            onClick={goHome}
            className="mt-8 px-8 h-[50px] rounded-full bg-[#007AFF] text-white text-[17px] font-semibold active:bg-[#0056b3]"
          >
            返回首页
          </button>
        </div>
      </div>
    )
  }

  const today = new Date()
  const dateStr = today.toLocaleDateString('zh-CN', { month: 'long', day: 'numeric', weekday: 'long' })
  const hour = today.getHours()
  const greeting = hour < 12 ? '早上好' : hour < 18 ? '下午好' : '晚上好'
  
  return (
    <div className="flex flex-col w-full min-h-screen bg-[#F5F5F7]">
      <div 
        className="relative w-full px-4 pt-8 pb-4 overflow-hidden"
        style={{
          backgroundColor: '#0A0F2C',
          minHeight: '140px'
        }}
      >
        <div className="absolute top-[-30px] right-[-20px] w-40 h-40 rounded-full bg-[#007AFF] opacity-20 blur-3xl" />
        <div className="absolute top-[20px] left-[-30px] w-32 h-32 rounded-full bg-[#5856D6] opacity-25 blur-3xl" />
        <div className="absolute bottom-[-10px] right-[20%] w-24 h-24 rounded-full bg-[#007AFF] opacity-15 blur-3xl" />
        
        <div className="relative z-10 flex justify-between items-center mb-3">
          <span className="text-white/70 text-[13px]">{dateStr}</span>
          <span className="text-white/70 text-[13px]">{greeting}，西影</span>
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          <h1 className="text-[26px] font-bold text-white text-center">相机租赁</h1>
          <p className="text-white/60 text-[13px] text-center">设备管理系统</p>
        </div>
      </div>

      <div className="px-4 pt-3 relative z-20">
        <div className="flex gap-2">
          <div className="flex-1 bg-gradient-to-br from-white to-[#FF9500]/5 rounded-xl p-3 shadow-sm border border-white h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#FF9500]/10 flex items-center justify-center flex-shrink-0">
                <Package className="w-4 h-4 text-[#FF9500]" />
              </div>
              <div>
                <p className="text-[20px] font-bold text-black">3</p>
                <p className="text-[11px] text-[#8E8E93] -mt-0.5">待发货</p>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-gradient-to-br from-white to-[#34C759]/5 rounded-xl p-3 shadow-sm border border-white h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#34C759]/10 flex items-center justify-center flex-shrink-0">
                <Truck className="w-4 h-4 text-[#34C759]" />
              </div>
              <div>
                <p className="text-[20px] font-bold text-black">2</p>
                <p className="text-[11px] text-[#8E8E93] -mt-0.5">待收货</p>
              </div>
            </div>
          </div>
          <div className="flex-1 bg-gradient-to-br from-white to-[#5856D6]/5 rounded-xl p-3 shadow-sm border border-white h-16">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#5856D6]/10 flex items-center justify-center flex-shrink-0">
                <QrCode className="w-4 h-4 text-[#5856D6]" />
              </div>
              <div>
                <p className="text-[20px] font-bold text-black">28</p>
                <p className="text-[11px] text-[#8E8E93] -mt-0.5">本月</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar px-4 py-3">
        <p className="text-[12px] font-bold text-[#007AFF] uppercase tracking-wider mb-2 pl-3 border-l-[3px] border-[#007AFF]">
          功能入口
        </p>
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
          {menuItems.map((item, index) => (
            <div key={item.id}>
              <button
                onClick={() => router.push(getRouteForScreen(item.id))}
                className="w-full flex items-center px-4 active:bg-[#E5E5EA] transition-colors"
                style={{ minHeight: '64px' }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mr-3 flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                >
                  <span className="text-white">{item.icon}</span>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-[15px] font-semibold text-black">{item.title}</p>
                  <p className="text-[12px] text-[#8E8E93]">{item.subtitle}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#C7C7CC]" />
              </button>
              {index < menuItems.length - 1 && (
                <div className="ml-[62px] h-[0.5px] bg-[rgba(60,60,67,0.12)]" />
              )}
            </div>
          ))}
        </div>

        <p className="text-[12px] font-bold text-[#007AFF] uppercase tracking-wider mt-4 mb-2 pl-3 border-l-[3px] border-[#007AFF]">
          说明
        </p>
        <div className="bg-white rounded-2xl p-3 shadow-sm">
          <p className="text-[13px] text-[#8E8E93] leading-relaxed">
            本系统用于相机租赁业务的日常管理，包括闲鱼/抖音渠道的订单处理、设备发货验机、收货入库以及客户归还登记等功能。
          </p>
        </div>
      </div>

      <div className="py-3 text-center">
        <p className="text-[11px] text-[#C7C7CC]">v1.0.0 · 相机租赁管理系统</p>
      </div>
    </div>
  )
}
