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

  // Add trailing slash for better compatibility with static hosting
  trailingSlash: true,
};

export default nextConfig;