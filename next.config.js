// next.config.js
module.exports = {
  allowedDevOrigins: ["192.168.1.111", "192.168.0.245"],
  outputFileTracingIncludes: {
    "/blog/[slug]/opengraph-image": ["./public/blog/**/*"],
    "/work/[slug]/opengraph-image": ["./public/work/**/*"],
  },
  async redirects() {
    return [
      {
        source: "/project/:slug",
        destination: "/work/:slug",
        permanent: true,
      },
    ];
  },
};
