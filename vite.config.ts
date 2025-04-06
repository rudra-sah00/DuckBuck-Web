import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { visualizer } from 'rollup-plugin-visualizer';
import { splitVendorChunkPlugin } from 'vite';
import { compression } from 'vite-plugin-compression2';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const isProduction = mode === 'production';
  
  return {
    plugins: [
      react(),
      // Split vendor chunks for better caching
      splitVendorChunkPlugin(),
      // Apply compression in production
      isProduction && compression({
        algorithm: 'brotliCompress',
        exclude: [/\.(br)$/, /\.(gz)$/, /\.(png|jpe?g|gif|webp)$/i],
        threshold: 1024, // Only compress files larger than 1KB
      }),
      // Generate bundle visualization in production
      isProduction && visualizer({
        open: false,
        gzipSize: true,
        brotliSize: true,
        filename: 'stats.html',
      }),
    ].filter(Boolean),
    
    build: {
      // Apply additional optimizations for production
      minify: 'terser',
      terserOptions: {
        compress: {
          drop_console: true,
          drop_debugger: true,
        },
      },
      rollupOptions: {
        output: {
          // Chunk splitting strategy
          manualChunks: {
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            'animation-vendor': ['framer-motion', 'gsap'],
            'ui-vendor': ['lucide-react'],
          },
          // Ensure proper asset handling
          assetFileNames: (assetInfo) => {
            const info = assetInfo.name || '';
            // Put fonts in a separate directory
            if (info.endsWith('.woff2') || 
                info.endsWith('.woff') || 
                info.endsWith('.ttf') || 
                info.endsWith('.eot')) {
              return 'assets/fonts/[name]-[hash][extname]';
            }
            return 'assets/[name]-[hash][extname]';
          },
          // Control JS file extensions
          entryFileNames: 'assets/[name]-[hash].js',
          chunkFileNames: 'assets/[name]-[hash].js',
          format: 'es'
        },
      },
      // Generate source maps in production
      sourcemap: false,
      // Turn on brotli compression size reporting
      reportCompressedSize: true,
      // Chunk size warning limit
      chunkSizeWarningLimit: 1000,
      // Ensure ESM is properly configured
      target: 'esnext',
    },
    
    optimizeDeps: {
      exclude: ['lucide-react'],
    },
    
    // Improve dev server performance
    server: {
      warmup: {
        clientFiles: ['./src/main.tsx', './src/App.tsx'],
      },
    },
    
    // Ensure proper asset handling
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },
  };
});
