/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    output: 'export',
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  allowedDevOrigins: ['192.168.1.7', '192.168.1.17'],
}

export default nextConfig