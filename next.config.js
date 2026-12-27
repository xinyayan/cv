/** @type {import('next').NextConfig} */
const nextConfig = {
  // Serve the static homepage built in the separate yanxy.xyz project.
  async rewrites() {
    return [{ source: "/", destination: "/index.html" }];
  },
  // Notes pages use relative links, so open them at their file paths.
  async redirects() {
    return [
      { source: "/notes", destination: "/notes/index.html", permanent: false },
      { source: "/notes/:course(math421|math431|math521|math632|reading)", destination: "/notes/:course/index.html", permanent: false },
    ];
  },
};

module.exports = nextConfig;
