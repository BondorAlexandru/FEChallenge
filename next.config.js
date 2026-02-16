/**
 * Next.js Configuration
 * 
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  compiler: {
    // Styled Components configuration for SSR
    styledComponents: {
      displayName: true, // Show component names in dev tools
      ssr: true, // Enable server-side rendering
      fileName: true, // Show file names in dev tools
    },
  },
};

module.exports = nextConfig;
