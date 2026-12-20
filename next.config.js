/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/Victor-Higoy-Jr-Resume.pdf",
        destination: "/Higoy-Jr-Victor-V.-CV.docx",
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig
