import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@open-chatkit/react", "@open-chatkit/server", "@open-chatkit/protocol", "@open-chatkit/widgets"],
};

export default nextConfig;
