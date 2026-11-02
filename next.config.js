// next.config.js
module.exports = {
  allowedDevOrigins: ["192.168.1.111", "192.168.0.245"],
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
