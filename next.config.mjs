/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: "/services", destination: "/studio", permanent: false }];
  },
};

export default nextConfig;
