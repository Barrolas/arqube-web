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
    };

export default nextConfig;
