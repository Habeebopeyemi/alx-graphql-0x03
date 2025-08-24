import type { NextConfig } from "next";
const { withSentryConfig } = require("@sentry/nextjs");

const nextConfig: NextConfig = {
  /* config options here */
  reactStrictMode: true,
};

module.exports = withSentryConfig(nextConfig, {
  org: "habeeb-ug",
  project: "profrontend-error-handling",
  // Only print logs for uploading source maps in CI
  // Set to `true` to suppress logs
  silent: !process.env.CI,
  // Automatically tree-shake Sentry logger statements to reduce bundle size
  disableLogger: true,
});

export default nextConfig;
