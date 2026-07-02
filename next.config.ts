import type { NextConfig } from "next";
import { BundleAnalyzerPlugin } from "webpack-bundle-analyzer";

const baseConfig: NextConfig = {/* config options here */};

const isAnalyzeEnabled = process.env.ANALYZE === "true";
const analyzeTarget = (process.env.ANALYZE_TARGET ?? "both").toLowerCase();
const openAnalyzer = process.env.OPEN_ANALYZER !== "false";

const shouldAnalyzeRuntime = (runtime: string | undefined) => {
  if (!runtime || runtime === "client") {
    return analyzeTarget === "browser" || analyzeTarget === "both";
  }

  return analyzeTarget === "server" || analyzeTarget === "both";
};

const nextConfig: NextConfig = {
  ...baseConfig,
  turbopack: {},
  webpack(config, options) {
    if (!isAnalyzeEnabled) {
      return config;
    }

    if (process.env.TURBOPACK) {
      console.warn(
        "Bundle analysis is not compatible with Turbopack builds. Re-run with --webpack or disable TURBOPACK.",
      );
      return config;
    }

    const runtime = options.nextRuntime;

    if (!shouldAnalyzeRuntime(runtime)) {
      return config;
    }

    config.plugins.push(
      new BundleAnalyzerPlugin({
        analyzerMode: "static",
        openAnalyzer,
        reportFilename: !runtime
          ? "./analyze/client.html"
          : `../${runtime === "nodejs" ? "../" : ""}analyze/${runtime}.html`,
      }),
    );

    return config;
  },
};

export default nextConfig;
