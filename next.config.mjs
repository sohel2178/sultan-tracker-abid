/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  output: "export",
  trailingSlash: true,
  experimental: {
    // Inline the stylesheet into the HTML to save one CDN request per visit.
    inlineCss: true,
  },
};

export default nextConfig;
