"use client"

import { useEffect, useState } from "react"

interface StatusBarProps {
  variant?: "default" | "light"
}

export function StatusBar({ variant = "default" }: StatusBarProps) {
  const [time, setTime] = useState("")

  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString("zh-CN", { hour: "2-digit", minute: "2-digit" }))
    }
    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className={`flex items-center justify-between px-6 py-2 ${variant === "light" ? "bg-white" : "bg-[#F2F2F7]"}`}>
      <span className="text-sm font-semibold text-black">{time}</span>
      <div className="flex items-center gap-1">
        {/* Signal bars */}
        <div className="flex items-end gap-[2px]">
          <div className="w-[3px] h-[4px] bg-black rounded-sm" />
          <div className="w-[3px] h-[6px] bg-black rounded-sm" />
          <div className="w-[3px] h-[8px] bg-black rounded-sm" />
          <div className="w-[3px] h-[10px] bg-black rounded-sm" />
        </div>
        {/* WiFi icon */}
        <svg className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 18c1.1 0 2 .9 2 2s-.9 2-2 2-2-.9-2-2 .9-2 2-2zm-4.9-2.1l1.4 1.4c1.9-1.9 5.1-1.9 7 0l1.4-1.4c-2.7-2.7-7.1-2.7-9.8 0zM2.5 11.3l1.4 1.4c4.5-4.5 11.7-4.5 16.2 0l1.4-1.4c-5.3-5.3-13.7-5.3-19 0z"/>
        </svg>
        {/* Battery */}
        <div className="flex items-center ml-1">
          <div className="w-6 h-3 border border-black rounded-[3px] flex items-center p-[1px]">
            <div className="w-full h-full bg-black rounded-[2px]" />
          </div>
          <div className="w-[2px] h-[5px] bg-black rounded-r-sm ml-[1px]" />
        </div>
      </div>
    </div>
  )
}
