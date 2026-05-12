import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function POST(request: NextRequest) {
  try {
    const uploadDir = path.join(process.cwd(), 'uploads');
    
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filename = request.headers.get('x-filename') || `video_${Date.now()}.mp4`;
    const filepath = path.join(uploadDir, filename);

    const arrayBuffer = await request.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    
    fs.writeFileSync(filepath, buffer);

    console.log(`Uploaded: ${filename} (${buffer.length} bytes)`);

    return NextResponse.json({ 
      success: true, 
      filename, 
      filepath,
      size: buffer.length
    });
  } catch (error: any) {
    console.error('Upload error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message 
    }, { status: 500 });
  }
}

export const dynamic = 'force-dynamic';
