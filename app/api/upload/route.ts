import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { existsSync } from 'fs'
import path from 'path'

export async function POST(request: NextRequest) {
  try {
    const filename = request.headers.get('X-Filename') || `video_${Date.now()}.mp4`
    const buffer = Buffer.from(await request.arrayBuffer())
    
    // 获取当前日期并格式化为 "2024年5月11日"
    const now = new Date()
    const year = now.getFullYear()
    const month = now.getMonth() + 1
    const day = now.getDate()
    const dateFolder = `${year}年${month}月${day}日`
    
    // 构建保存路径: D:\发货视频\2024年5月11日\
    const baseDir = 'D:\\发货视频'
    const uploadsDir = path.join(baseDir, dateFolder)
    
    // 确保目录存在
    if (!existsSync(uploadsDir)) {
      await mkdir(uploadsDir, { recursive: true })
    }
    
    // 保存文件
    const filepath = path.join(uploadsDir, filename)
    await writeFile(filepath, buffer)
    
    return NextResponse.json({
      success: true,
      filename,
      path: filepath,
      dateFolder,
      size: buffer.length
    })
  } catch (error: any) {
    console.error('上传失败:', error)
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}
