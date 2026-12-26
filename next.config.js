/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/context',
        destination: '/how-we-score#context',
        permanent: false,
      },
      {
        source: '/benefits',
        destination: '/admin#admin-benefits',
        permanent: false,
      },
      {
        source: '/yesterdays-builds',
        destination: '/daily-loop',
        permanent: true,
      },
    ]
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      '@metamask/sdk': false,
      '@react-native-async-storage/async-storage': false,
      'pino-pretty': false,
    }
    return config
  },
}
module.exports = nextConfig
