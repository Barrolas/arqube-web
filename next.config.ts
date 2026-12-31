import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "true";
const basePath = githubPages ? "/arqube-web" : "";

const nextConfig: NextConfig = githubPages
  ? {
      output: "export",
      basePath,
      trailingSlash: true,
      images: { unoptimized: true },
      env: {
        NEXT_PUBLIC_BASE_PATH: basePath,
      },
    }
  : {
      cacheComponents: true,
      partialPrefetching: true,
      allowedDevOrigins: [
        "192.168.100.8",
        "192.168.*.*",
        "10.*.*.*",
        "172.*.*.*",
      ],
    };

export default nextConfig;
