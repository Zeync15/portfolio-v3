import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The resume is served as "Ze Yen Resume.pdf" so it saves under that name
  // however it is downloaded; keep the old address working for shared links.
  async redirects() {
    return [
      {
        source: "/resume.pdf",
        destination: "/Ze%20Yen%20Resume.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
