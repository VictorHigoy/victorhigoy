/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/Higoy-Jr-Victor-V.-CV.docx",
        destination: "/Victor-Higoy-Jr-Resume.pdf",
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig
