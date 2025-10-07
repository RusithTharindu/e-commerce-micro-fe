import type { NextConfig } from "next";
const { NextFederationPlugin } = require("@module-federation/nextjs-mf");

const remotes = (isServer: boolean | string) => {
  const location = isServer ? "ssr" : "chunks";

  return {
    // Structure: 'remoteName': 'remoteId@remoteURL/_next/static/location/remoteEntry.js'
    product: `product@http://localhost:3001/_next/static/${location}/remoteEntry.js`,
    cart: `cart@http://localhost:3002/_next/static/${location}/remoteEntry.js`,
  };
};

const nextConfig: NextConfig = {
  webpack(config, options) {
    const { isServer } = options;

    config.plugins.push(
      new NextFederationPlugin({
        name: "shop_host",
        remotes: remotes(isServer),
        filename: "static/chunks/remoteEntry.js",
      })
    );
    return config;
  },
};

export default nextConfig;
