"use client"

import { useState, useEffect } from "react"
import { ChevronRight, QrCode, Printer, X, Settings } from "lucide-react"
import { NavBar } from "@/components/ios/nav-bar"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

interface Order {
  id: string
  orderNo: string
  customerName: string
  productName: string
  orderDate: string
}

interface PendingShipmentListProps {
  onBack: () => void
  onSelectOrder: (order: Order) => void
}

// 使用 Google Chart API 生成真实可扫描的二维码
function QRCodeImage({ value, size = 240 }: { value: string; size?: number }) {
  const [isLoading, setIsLoading] = useState(true)
  const encodedValue = encodeURIComponent(value)
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodedValue}`

  return (
    <div className="bg-white p-4 rounded-lg" style={{ width: size + 32, height: size + 32 }}>
      {isLoading && (
        <div
          className="flex items-center justify-center"
          style={{ width: size, height: size }}
        >
          <div className="w-8 h-8 border-2 border-[#007AFF] border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      <img
        src={qrUrl}
        alt="QR Code"
        width={size}
        height={size}
        className={`block transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        onLoad={() => setIsLoading(false)}
        onError={() => setIsLoading(false)}
      />
    </div>
  )
}

const mockOrders: Order[] = [
  {
    id: "1",
    orderNo: "XY20240601001",
    customerName: "张三",
    productName: "索尼 A7M4 全画幅微单相机",
    orderDate: "2024-06-01",
  },
  {
    id: "2",
    orderNo: "XY20240601002",
    customerName: "李四",
    productName: "佳能 EOS R6 Mark II",
    orderDate: "2024-06-01",
  },
  {
    id: "3",
    orderNo: "XY20240601003",
    customerName: "王五",
    productName: "索尼 24-70mm F2.8 GM II",
    orderDate: "2024-06-02",
  },
  {
    id: "4",
    orderNo: "XY20240602001",
    customerName: "赵六",
    productName: "大疆 DJI RS 3 Pro 稳定器",
    orderDate: "2024-06-02",
  },
  {
    id: "5",
    orderNo: "XY20240602002",
    customerName: "孙七",
    productName: "索尼 FX30 电影机套装",
    orderDate: "2024-06-02",
  },
]

export function PendingShipmentList({ onBack, onSelectOrder }: PendingShipmentListProps) {
  const [selectedOrderForQR, setSelectedOrderForQR] = useState<Order | null>(null)
  const [showSettings, setShowSettings] = useState(false)
  const [baseUrl, setBaseUrl] = useState("")

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('appBaseUrl')
      if (saved) {
        setBaseUrl(saved)
      } else {
        const defaultUrl = window.location.origin
        setBaseUrl(defaultUrl)
        localStorage.setItem('appBaseUrl', defaultUrl)
      }
    }
  }, [])

  const handleSaveBaseUrl = () => {
    if (baseUrl.trim()) {
      localStorage.setItem('appBaseUrl', baseUrl.trim())
      setShowSettings(false)
      alert('基础地址已保存！')
    }
  }

  const handlePrint = () => {
    const printWindow = window.open('', '_blank')
    if (printWindow && selectedOrderForQR) {
      const baseUrl = typeof window !== 'undefined' ? (localStorage.getItem('appBaseUrl') || window.location.origin) : ''
      const qrValue = `${baseUrl}/return?orderNo=${selectedOrderForQR.orderNo}&customerName=${encodeURIComponent(selectedOrderForQR.customerName)}`
      const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(qrValue)}`
      printWindow.document.write(`
        <html>
          <head>
            <title>打印二维码 - ${selectedOrderForQR.orderNo}</title>
            <style>
              body {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                min-height: 100vh;
                margin: 0;
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              }
              .container {
                text-align: center;
                padding: 40px;
              }
              .qr-code {
                width: 300px;
                height: 300px;
                margin: 20px auto;
              }
              .qr-code img {
                width: 100%;
                height: 100%;
              }
              .order-info {
                margin-top: 20px;
                font-size: 16px;
                color: #333;
              }
              .order-no {
                font-size: 20px;
                font-weight: bold;
                margin-bottom: 8px;
              }
              .customer-name {
                font-size: 18px;
                color: #666;
              }
              .hint {
                margin-top: 30px;
                font-size: 14px;
                color: #999;
              }
              @media print {
                body { -webkit-print-color-adjust: exact; }
              }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="order-info">
                <div class="order-no">订单号: ${selectedOrderForQR.orderNo}</div>
                <div class="customer-name">客户: ${selectedOrderForQR.customerName}</div>
              </div>
              <div class="qr-code">
                <img src="${qrUrl}" alt="QR Code" />
              </div>
              <div class="hint">请使用微信扫码填写归还信息</div>
            </div>
            <script>window.onload = () => { setTimeout(() => window.print(), 500); };</script>
          </body>
        </html>
      `)
      printWindow.document.close()
    }
  }

  return (
    <div className="flex flex-col h-full bg-[#F2F2F7]">

      <div className="relative">
        <NavBar title="待发货" badge={mockOrders.length} showBack onBack={onBack} />
        <button
          onClick={() => setShowSettings(true)}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full active:bg-[#E5E5EA] transition-colors"
          title="设置基础地址"
        >
          <Settings className="w-5 h-5 text-[#007AFF]" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar px-4 py-4">
        <div className="bg-white rounded-xl overflow-hidden">
          {mockOrders.map((order, index) => (
            <div
              key={order.id}
              className="w-full text-left active:bg-[#E5E5EA] transition-colors"
            >
              <div className="flex items-center px-4 py-3">
                <button
                  onClick={() => onSelectOrder(order)}
                  className="flex-1 min-w-0 text-left"
                >
                  <p className="text-xs text-[#8E8E93] mb-1">{order.orderNo}</p>
                  <p className="text-[17px] font-semibold text-black truncate">
                    {order.customerName}
                  </p>
                  <p className="text-[15px] text-[#8E8E93] truncate mt-0.5">
                    {order.productName}
                  </p>
                </button>
                <div className="flex items-center gap-2 ml-3">
                  <span className="text-sm text-[#8E8E93]">{order.orderDate}</span>
                  <button
                    onClick={() => setSelectedOrderForQR(order)}
                    className="p-2 rounded-full bg-[#007AFF]/10 active:bg-[#007AFF]/20 transition-colors"
                    title="生成归还二维码"
                  >
                    <QrCode className="w-5 h-5 text-[#007AFF]" />
                  </button>
                  <ChevronRight className="w-5 h-5 text-[#C7C7CC]" />
                </div>
              </div>
              {index < mockOrders.length - 1 && (
                <div className="ml-4 h-[0.5px] bg-[rgba(60,60,67,0.12)]" />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 二维码弹窗 */}
      <Dialog open={!!selectedOrderForQR} onOpenChange={() => setSelectedOrderForQR(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              <span>归还二维码</span>
            </DialogTitle>
          </DialogHeader>
          {selectedOrderForQR && (
            <div className="flex flex-col items-center py-4">
              <div className="bg-[#F2F2F7] rounded-xl p-4 w-full mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-[15px] text-[#8E8E93]">订单号</span>
                  <span className="text-[15px] text-black font-medium">{selectedOrderForQR.orderNo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[15px] text-[#8E8E93]">客户姓名</span>
                  <span className="text-[15px] text-black font-medium">{selectedOrderForQR.customerName}</span>
                </div>
              </div>

              <QRCodeImage
                value={`${typeof window !== 'undefined' ? (localStorage.getItem('appBaseUrl') || window.location.origin) : ''}/return?orderNo=${selectedOrderForQR.orderNo}&customerName=${encodeURIComponent(selectedOrderForQR.customerName)}`}
                size={240}
              />

              <p className="text-[13px] text-[#8E8E93] mt-4 text-center">
                客户扫码后可填写归还快递单号
              </p>

              <div className="flex gap-3 mt-6 w-full">
                <Button
                  variant="outline"
                  className="flex-1 h-[44px]"
                  onClick={() => setSelectedOrderForQR(null)}
                >
                  <X className="w-4 h-4 mr-2" />
                  关闭
                </Button>
                <Button
                  className="flex-1 h-[44px] bg-[#007AFF] hover:bg-[#0056b3]"
                  onClick={handlePrint}
                >
                  <Printer className="w-4 h-4 mr-2" />
                  打印二维码
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* 设置弹窗 */}
      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>设置基础地址</DialogTitle>
          </DialogHeader>
          <div className="py-4">
            <p className="text-[13px] text-[#8E8E93] mb-3">
              设置二维码中使用的基础地址，例如：<br/>
              <span className="text-[#007AFF]">https://your-domain.com</span> 或 <span className="text-[#007AFF]">http://192.168.1.100:3000</span>
            </p>
            <Input
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              placeholder="https://your-domain.com"
              className="h-[44px]"
            />
            <div className="flex gap-3 mt-4">
              <Button
                variant="outline"
                className="flex-1 h-[44px]"
                onClick={() => setShowSettings(false)}
              >
                取消
              </Button>
              <Button
                className="flex-1 h-[44px] bg-[#007AFF] hover:bg-[#0056b3]"
                onClick={handleSaveBaseUrl}
              >
                保存
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export type { Order }
