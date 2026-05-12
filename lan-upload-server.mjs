import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3001;
const UPLOAD_DIR = path.join(__dirname, 'uploads');

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  if (req.url === '/upload' && req.method === 'POST') {
    const filename = req.headers['x-filename'] || `video_${Date.now()}.mp4`;
    const filepath = path.join(UPLOAD_DIR, filename);
    
    const writeStream = fs.createWriteStream(filepath);
    
    req.pipe(writeStream);
    
    req.on('end', () => {
      writeStream.end();
      console.log(`Received: ${filename}`);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: true, filename, filepath }));
    });
    
    req.on('error', (err) => {
      console.error('Upload error:', err);
      res.writeHead(500, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ success: false, error: err.message }));
    });
    return;
  }

  if (req.url === '/files' && req.method === 'GET') {
    const files = fs.readdirSync(UPLOAD_DIR).map(f => ({
      name: f,
      size: fs.statSync(path.join(UPLOAD_DIR, f)).size,
      time: fs.statSync(path.join(UPLOAD_DIR, f)).mtime
    }));
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(files));
    return;
  }

  res.writeHead(404);
  res.end('Not Found');
});

server.listen(PORT, () => {
  console.log(`\n📁 LAN Upload Server running at:`);
  console.log(`   http://localhost:${PORT}`);
  
  const { networkInterfaces } = require('os');
  const nets = networkInterfaces();
  
  for (const name of Object.keys(nets)) {
    for (const net of nets[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        console.log(`   http://${net.address}:${PORT}`);
      }
    }
  }
  
  console.log(`\n📂 Uploaded files will be saved to: ${UPLOAD_DIR}`);
  console.log(`\nWaiting for uploads...\n`);
});
