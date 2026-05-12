"use client"

import { useState, useRef, useEffect } from "react"
import { Camera, X } from "lucide-react"
import type { Order } from "./pending-shipment-list"

interface VideoUploadProps {
  order: Order
  onBack: () => void
  onConfirm: () => void
}

interface VideoFile {
  name: string
  size: number
  path: string
  url?: string
  blob?: Blob
}

export function VideoUpload({ order, onBack, onConfirm }: VideoUploadProps) {
  const [videoFile, setVideoFile] = useState<VideoFile | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isRecording, setIsRecording] = useState(false)
  const [mediaStream, setMediaStream] = useState<MediaStream | null>(null)
  const [lanServerUrl, setLanServerUrl] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('lanServerUrl') || '/api/upload'
    }
    return '/api/upload'
  })
  const fileInputRef = useRef<HTMLInputElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const mediaRecorderRef = useRef<MediaRecorder | null>(null)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setVideoFile({
        name: file.name,
        size: file.size,
        path: file.name,
        url: url,
        blob: file
      })
    }
  }

  const handleConfirm = async () => {
    if (!videoFile) return
    
    setIsUploading(true)
    
    try {
       if (videoFile.blob) {
         console.log("正在上传到:", `${lanServerUrl}`)
         const response = await fetch(`${lanServerUrl}`, {
           method: 'POST',
           headers: {
             'X-Filename': videoFile.name,
           },
           body: videoFile.blob,
         })
         
         if (response.ok) {
           const result = await response.json()
           console.log("上传成功:", result)
           alert(`上传成功！\n保存位置: ${result.path}\n文件夹: ${result.dateFolder}\n文件大小: ${(result.size / 1024 / 1024).toFixed(2)} MB`)
           setIsUploading(false)
           onConfirm()
           return
         } else {
           const errorText = await response.text()
           console.error("上传失败:", response.status, errorText)
           alert(`上传失败: ${response.statusText}\n${errorText}`)
         }
       } else {
         console.log("视频路径:", videoFile.path)
       }
     } catch (error: any) {
       console.error("上传错误:", error)
       alert(`上传失败，请检查服务器是否运行或地址是否正确\n\n错误: ${error.message}`)
     }
    
    setIsUploading(false)
  }

  const clearFile = () => {
    if (mediaStream) {
      mediaStream.getTracks().forEach(track => track.stop())
      setMediaStream(null)
    }
    setVideoFile(null)
    if (fileInputRef.current) fileInputRef.current.value = ""
  }

  const [isPreviewing, setIsPreviewing] = useState(false)

  const startCameraPreview = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        alert("您的浏览器不支持摄像头功能，请使用现代浏览器（Chrome、Safari、Edge等）或通过 HTTPS 访问")
        return
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { 
          width: { ideal: 1920 }, 
          height: { ideal: 1080 }, 
          facingMode: "environment",
          deviceId: undefined
        },
        audio: true
      })
      
      console.log("摄像头流获取成功:", stream)
      setMediaStream(stream)
      setIsPreviewing(true)
    } catch (error: any) {
      console.error("Failed to access camera:", error)
      if (error.name === 'NotAllowedError' || error.name === 'PermissionDeniedError') {
        alert("请在浏览器设置中允许摄像头权限")
      } else if (error.name === 'NotFoundError' || error.name === 'DevicesNotFoundError') {
        alert("未检测到摄像头设备")
      } else if (error.name === 'NotReadableError' || error.name === 'TrackStartError') {
        alert("摄像头正在被其他应用使用")
      } else {
        alert(`无法访问摄像头: ${error.message || '未知错误'}`)
      }
    }
  }

  const startRecording = () => {
    if (!mediaStream) return

    if (!window.MediaRecorder) {
      alert("您的浏览器不支持视频录制功能")
      return
    }

    const mimeType = MediaRecorder.isTypeSupported('video/mp4') ? 'video/mp4' : 'video/webm'
    const mediaRecorder = new MediaRecorder(mediaStream, { mimeType })
    mediaRecorderRef.current = mediaRecorder

    const chunks: Blob[] = []

    mediaRecorder.ondataavailable = (event) => {
      if (event.data.size > 0) {
        chunks.push(event.data)
      }
    }

    mediaRecorder.onstop = () => {
      const blob = new Blob(chunks, { type: mimeType })
      const url = URL.createObjectURL(blob)
      const now = new Date()
      const year = now.getFullYear()
      const month = String(now.getMonth() + 1).padStart(2, '0')
      const day = String(now.getDate()).padStart(2, '0')
      const hours = String(now.getHours()).padStart(2, '0')
      const minutes = String(now.getMinutes()).padStart(2, '0')
      const seconds = String(now.getSeconds()).padStart(2, '0')
      const formattedTime = `${year}${month}${day}_${hours}${minutes}${seconds}`
      setVideoFile({
        name: `${formattedTime}.${mimeType === 'video/mp4' ? 'mp4' : 'webm'}`,
        size: blob.size,
        path: url,
        url: url,
        blob: blob
      })
      setIsPreviewing(false)
    }

    mediaRecorder.start()
    setIsRecording(true)
  }

  const stopCameraRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop()
    }
    if (mediaStream) {
      mediaStream.getTracks().forEach(track => track.stop())
      setMediaStream(null)
    }
    setIsRecording(false)
    setIsPreviewing(false)
  }

  const cancelCameraPreview = () => {
    if (mediaStream) {
      mediaStream.getTracks().forEach(track => track.stop())
      setMediaStream(null)
    }
    setIsPreviewing(false)
  }

  useEffect(() => {
    if (videoRef.current && mediaStream) {
      videoRef.current.srcObject = mediaStream
      // 确保视频播放
      videoRef.current.play().catch(err => {
        console.error("视频播放失败:", err)
      })
    }
  }, [mediaStream])

  useEffect(() => {
    return () => {
      if (mediaStream) {
        mediaStream.getTracks().forEach(track => track.stop())
      }
      if (videoFile?.url) {
        URL.revokeObjectURL(videoFile.url)
      }
    }
  }, [])

  return (
    <div className="flex flex-col h-full bg-[#F2F2F7]">
      <div className="bg-white border-b border-[#E5E5EA] px-4 pt-12 pb-3 flex items-center justify-between">
        <button onClick={onBack} className="text-[17px] text-[#007AFF]">返回</button>
        <h1 className="text-[17px] font-semibold text-black">上传验机视频</h1>
        <button 
          onClick={() => {
            const url = prompt("请输入局域网服务器地址:", lanServerUrl)
            if (url) {
              setLanServerUrl(url)
              localStorage.setItem('lanServerUrl', url)
            }
          }} 
          className="text-[15px] text-[#007AFF]"
        >
          设置
        </button>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar px-4 py-4">
        <div className="bg-white rounded-xl p-4 mb-4">
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-[15px] text-[#8E8E93]">订单号</span>
              <span className="text-[15px] text-black">{order.orderNo}</span>
            </div>
            <div className="h-[0.5px] bg-[rgba(60,60,67,0.12)]" />
            <div className="flex justify-between">
              <span className="text-[15px] text-[#8E8E93]">客户姓名</span>
              <span className="text-[15px] text-black">{order.customerName}</span>
            </div>
            <div className="h-[0.5px] bg-[rgba(60,60,67,0.12)]" />
            <div className="flex justify-between">
              <span className="text-[15px] text-[#8E8E93]">租赁产品</span>
              <span className="text-[15px] text-black text-right max-w-[60%]">{order.productName}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl p-4">
          <input ref={fileInputRef} type="file" accept="video/*" onChange={handleFileSelect} className="hidden" />

          {(isPreviewing || isRecording) && mediaStream ? (
            <div className="space-y-4">
              <div className="relative w-full bg-black rounded-xl overflow-hidden" style={{ height: 'calc(100vh - 380px)', minHeight: '400px' }}>
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover"
                  onLoadedMetadata={(e) => {
                    console.log("视频元数据加载完成")
                    e.currentTarget.play().catch(err => console.error("播放失败:", err))
                  }}
                  onCanPlay={() => console.log("视频可以播放")}
                  onError={(e) => console.error("视频错误:", e)}
                />
                {isRecording ? (
                  <>
                    <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/50 px-3 py-1.5 rounded-full">
                      <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                      <span className="text-[13px] text-white font-medium">录制中</span>
                    </div>
                    <button
                      onClick={stopCameraRecording}
                      className="absolute bottom-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg"
                    >
                      <div className="w-7 h-7 bg-red-500 rounded-sm" />
                    </button>
                  </>
                ) : (
                  <>
                    <div className="absolute top-3 left-3 flex items-center gap-2 bg-black/50 px-3 py-1.5 rounded-full">
                      <span className="w-3 h-3 bg-green-500 rounded-full" />
                      <span className="text-[13px] text-white font-medium">预览中</span>
                    </div>
                    <div className="absolute bottom-6 left-0 right-0 flex items-center justify-center gap-4 px-4">
                      <button
                        onClick={cancelCameraPreview}
                        className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
                      >
                        <X className="w-7 h-7 text-white" />
                      </button>
                      <button
                        onClick={startRecording}
                        className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center shadow-lg"
                      >
                        <div className="w-6 h-6 bg-white rounded-full" />
                      </button>
                    </div>
                  </>
                )}
              </div>
              <p className="text-center text-[14px] text-[#8E8E93]">
                {isRecording ? "点击方块按钮停止录制" : "点击红色按钮开始录制"}
              </p>
            </div>
          ) : !videoFile ? (
            <div className="space-y-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full aspect-video border-2 border-dashed border-[#C7C7CC] rounded-xl flex flex-col items-center justify-center gap-3"
              >
                <div className="w-16 h-16 rounded-full bg-[#F2F2F7] flex items-center justify-center">
                  <Camera className="w-8 h-8 text-[#8E8E93]" />
                </div>
                <p className="text-[17px] text-[#007AFF] font-medium">选择视频文件</p>
              </button>

              <div className="flex items-center">
                <div className="flex-1 border-t border-[#E5E5EA]" />
                <span className="px-2 text-[12px] text-[#8E8E93]">或</span>
                <div className="flex-1 border-t border-[#E5E5EA]" />
              </div>

              <button
                onClick={startCameraPreview}
                className="w-full aspect-video border-2 border-dashed border-[#007AFF] bg-[#007AFF]/5 rounded-xl flex flex-col items-center justify-center gap-3"
              >
                <div className="w-16 h-16 rounded-full bg-[#007AFF]/10 flex items-center justify-center">
                  <Camera className="w-8 h-8 text-[#007AFF]" />
                </div>
                <p className="text-[17px] text-[#007AFF] font-medium">摄像头录制</p>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="relative w-full bg-black rounded-xl overflow-hidden" style={{ height: 'calc(100vh - 380px)', minHeight: '400px' }}>
                <video
                  controls
                  className="w-full h-full object-contain"
                  src={videoFile.url || videoFile.path}
                />
                <button onClick={clearFile} className="absolute top-2 right-2 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center">
                  <X className="w-5 h-5 text-white" />
                </button>
              </div>
              <div className="bg-[#F2F2F7] rounded-xl p-3">
                <p className="text-[13px] text-[#8E8E93] mb-1">文件名:</p>
                <p className="text-[14px] text-black font-mono break-all">{videoFile.name}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="px-4 pb-8 pt-4 bg-[#F2F2F7]">
        <button
          onClick={handleConfirm}
          disabled={!videoFile || isUploading}
          className={`w-full h-[50px] rounded-full text-[17px] font-semibold ${
            videoFile && !isUploading ? "bg-[#007AFF] text-white" : "bg-[#E5E5EA] text-[#8E8E93]"
          }`}
        >
          {isUploading ? "上传中..." : "确认发货"}
        </button>
      </div>
    </div>
  )
}