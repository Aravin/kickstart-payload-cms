import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_PAYLOAD_API_URL:
      process.env.NEXT_PUBLIC_PAYLOAD_API_URL || "http://localhost:3001",
  },
};

export default nextConfig;
