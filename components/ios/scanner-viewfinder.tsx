"use client"

interface ScannerViewfinderProps {
  onScan?: () => void
}

export function ScannerViewfinder({ onScan }: ScannerViewfinderProps) {
  return (
    <div
      className="relative bg-black/90 aspect-square max-h-[280px] cursor-pointer"
      onClick={onScan}
    >
      {/* Corner brackets */}
      <div className="absolute inset-8">
        {/* Top Left */}
        <div className="absolute top-0 left-0 w-8 h-8 border-l-[3px] border-t-[3px] border-white rounded-tl-lg" />
        {/* Top Right */}
        <div className="absolute top-0 right-0 w-8 h-8 border-r-[3px] border-t-[3px] border-white rounded-tr-lg" />
        {/* Bottom Left */}
        <div className="absolute bottom-0 left-0 w-8 h-8 border-l-[3px] border-b-[3px] border-white rounded-bl-lg" />
        {/* Bottom Right */}
        <div className="absolute bottom-0 right-0 w-8 h-8 border-r-[3px] border-b-[3px] border-white rounded-br-lg" />
      </div>

      {/* Scan line */}
      <div className="absolute left-8 right-8 top-8 bottom-8 overflow-hidden">
        <div className="absolute left-0 right-0 h-[2px] bg-[#007AFF] shadow-[0_0_8px_2px_rgba(0,122,255,0.5)] animate-scan-line" />
      </div>
    </div>
  )
}
