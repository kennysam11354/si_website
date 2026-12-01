/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async headers() {
    const noIndexHeaders = [
      {
        key: "X-Robots-Tag",
        value: "noindex, nofollow, noarchive, nosnippet",
      },
    ];
    return [
      {
        source: "/client/:path*",
        headers: noIndexHeaders,
      },
      {
        source: "/client2/:path*",
        headers: noIndexHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/client2",
        destination: "/client2/index.html",
        permanent: false,
      },
      {
        source: "/client2/kr",
        destination: "/client2/kr/index.html",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
