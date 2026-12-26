import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // exceljs pulls in unzipper, which mentions an optional AWS package we don't
  // install. Loading exceljs from node_modules keeps the build from looking for it.
  serverExternalPackages: ["exceljs"],
};

export default nextConfig;
