/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compiler: {
    // Strip console.* in production builds (keeps errors).
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
  },
  async redirects() {
    // The old BriefPilot write-up now lives at the demo page.
    return [{ source: "/work/briefpilot", destination: "/demo/briefpilot", permanent: true }];
  },
};

export default nextConfig;
