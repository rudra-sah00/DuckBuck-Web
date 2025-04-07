/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static HTML export for Firebase hosting
  output: 'export',
  
  // Disable ESLint during builds
  eslint: {
    ignoreDuringBuilds: true,
  },
  
  // Disable image optimization since it's not supported in static exports
  images: {
    unoptimized: true,
  },
};

export default nextConfig; 