declare module "webpack-bundle-analyzer" {
  export interface BundleAnalyzerPluginOptions {
    analyzerMode?: string;
    logLevel?: string;
    openAnalyzer?: boolean;
    reportFilename?: string;
  }

  export class BundleAnalyzerPlugin {
    constructor(options?: BundleAnalyzerPluginOptions);
  }
}
