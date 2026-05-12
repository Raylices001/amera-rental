"use client"

import { ChevronLeft } from "lucide-react"

interface NavBarProps {
  title: string
  badge?: number
  onBack?: () => void
  showBack?: boolean
  largeTitle?: boolean
}

export function NavBar({ title, badge, onBack, showBack = false, largeTitle = false }: NavBarProps) {
  if (largeTitle) {
    return (
      <div className="bg-[#F2F2F7] px-4 pt-2 pb-3">
        <h1 className="text-[34px] font-bold text-black">{title}</h1>
      </div>
    )
  }

  return (
    <div className="relative flex items-center justify-center h-11 bg-[#F2F2F7] border-b border-ios-separator">
      {showBack && onBack && (
        <button
          onClick={onBack}
          className="absolute left-0 flex items-center pl-2 pr-4 h-full text-[#007AFF] active:opacity-50"
        >
          <ChevronLeft className="w-6 h-6" strokeWidth={2.5} />
          <span className="text-[17px]">返回</span>
        </button>
      )}
      <div className="flex items-center gap-2">
        <span className="text-[17px] font-semibold text-black">{title}</span>
        {badge !== undefined && badge > 0 && (
          <span className="px-2 py-0.5 text-xs font-medium text-white bg-[#007AFF] rounded-full min-w-[20px] text-center">
            {badge}
          </span>
        )}
      </div>
    </div>
  )
}
