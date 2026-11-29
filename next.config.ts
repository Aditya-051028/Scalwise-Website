import type { NextConfig } from "next";
import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig: NextConfig = {
  // The products section (AI Cashflow ebook) was retired. Old links, bookmarks and
  // search results go to the homepage instead of a 404.
  async redirects() {
    return [
      { source: "/products", destination: "/", permanent: true },
      { source: "/products/:path*", destination: "/", permanent: true },
    ];
  },
};

export default withPayload(nextConfig);
