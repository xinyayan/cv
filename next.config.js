/** @type {import('next').NextConfig} */
const nextConfig = {
  // Serve the static homepage built in the separate yanxy.xyz project.
  async rewrites() {
    return [{ source: "/", destination: "/index.html" }];
  },
};

module.exports = nextConfig;
