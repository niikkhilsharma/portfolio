import { withContentCollections } from "@content-collections/next";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    // App Router: inlines CSS in HTML on first load (not optimizeCss/Critters).
    inlineCss: true,
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/resume.pdf", destination: "/api/resume" },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        source: "/hls/:path*.m3u8",
        headers: [
          {
            key: "Content-Type",
            value: "application/vnd.apple.mpegurl",
          },
        ],
      },
      {
        source: "/hls/:path*.ts",
        headers: [
          {
            key: "Content-Type",
            value: "video/mp2t",
          },
        ],
      },
    ];
  },
};

// withContentCollections must be the outermost plugin
export default withContentCollections(nextConfig);
