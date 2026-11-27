/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static export: produces a plain `out/` folder that deploys free on
  // Cloudflare Pages, Netlify, Vercel, GitHub Pages, etc.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
