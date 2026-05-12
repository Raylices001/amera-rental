import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    console.log('Proxy request body:', body)
    console.log('API Key:', process.env.API_KEY ? '已设置' : '未设置')
    
    const response = await fetch('https://nest2.fakepx.com/api/openapi', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
'key': process.env.API_KEY || '',
'Accept': 'application/json',
      },
      body: JSON.stringify(body),
    })

    console.log('Target API status:', response.status, 'URL: https://nest2.fakepx.com/api/openapi')
    
    // 检查响应状态
    if (!response.ok) {
      const errorText = await response.text()
      console.error('Target API error:', errorText)
      return NextResponse.json(
        { code: response.status, msg: `目标API错误: ${errorText}`, data: null },
        { status: 200 }
      )
    }

    const data = await response.json()
    console.log('Target API response:', data)
    
    return NextResponse.json(data)
  } catch (error) {
    console.error('API proxy error:', error)
    const errorMessage = error instanceof Error ? error.message : '未知错误'
    return NextResponse.json(
      { code: 500, msg: `代理请求失败: ${errorMessage}`, data: null },
      { status: 200 }
    )
  }
}
