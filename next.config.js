// /** @type {import('next').NextConfig} */

// module.exports = {
//   async rewrites() {
//     return [
//       {
//         source: "/",
//         destination: "/home",
//       },
//       {
//         source: "/admin",
//         destination: "/admin/index.html",
//       },
//     ];
//   },
// }

/** @type {import('next').NextConfig} */
const webpack = require('webpack');

module.exports = {
  async rewrites() {
    return [
      {
        source: "/",
        destination: "/home",
      },
      {
        source: "/admin",
        destination: "/admin/index.html",
      },
    ];
  },
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.plugins.push(
        new webpack.NormalModuleReplacementPlugin(/^node:/, (resource) => {
          resource.request = resource.request.replace(/^node:/, '');
        })
      );

      config.resolve.fallback = {
        ...config.resolve.fallback,
        crypto: false,
        stream: false,
        fs: false, // <--- Add this line here
      };
    }
    return config;
  },
}