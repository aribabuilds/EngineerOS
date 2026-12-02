/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compiler: {
    // Strip console.* in production builds (keeps errors).
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
  },
  async redirects() {
    // The short BriefPilot demo page became the full case study.
    return [{ source: "/demo/briefpilot", destination: "/work/briefpilot", permanent: true }];
  },
};

export default nextConfig;
