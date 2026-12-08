import type { NextConfig } from "next";

// Static export: the whole site is prebuilt into the "out" folder and served
// as plain files, so it runs on a static host with no server.
const nextConfig: NextConfig = {
  output: "export",
  // Write each page as its own folder with an index.html (out/home/index.html),
  // so /home works on any static host, not only ones that add ".html".
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
};

export default nextConfig;
