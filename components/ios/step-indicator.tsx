"use client"

import { Check } from "lucide-react"

interface Step {
  label: string
  status: "done" | "active" | "pending"
}

interface StepIndicatorProps {
  steps: Step[]
}

export function StepIndicator({ steps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center py-4 px-6 bg-[#F2F2F7]">
      {steps.map((step, index) => (
        <div key={index} className="flex items-center">
          <div className="flex flex-col items-center">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-sm font-medium ${
                step.status === "done"
                  ? "bg-[#34C759] text-white"
                  : step.status === "active"
                  ? "bg-[#007AFF] text-white"
                  : "bg-[#E5E5EA] text-[#8E8E93]"
              }`}
            >
              {step.status === "done" ? (
                <Check className="w-4 h-4" strokeWidth={3} />
              ) : (
                index + 1
              )}
            </div>
            <span
              className={`mt-1 text-xs ${
                step.status === "active"
                  ? "text-[#007AFF] font-medium"
                  : step.status === "done"
                  ? "text-[#34C759]"
                  : "text-[#8E8E93]"
              }`}
            >
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`w-12 h-[2px] mx-2 mt-[-16px] ${
                steps[index + 1].status === "pending"
                  ? "bg-[#E5E5EA]"
                  : "bg-[#007AFF]"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  )
}
