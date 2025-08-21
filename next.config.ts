import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    compiler: { styledComponents: true },
    images: { domains: ["picsum.photos"] },
};

export default nextConfig;
