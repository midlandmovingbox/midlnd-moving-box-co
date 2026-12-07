/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    // Let browsers and Google reuse site images for a day (and refresh in the background), so repeat visits are fast
    // but a replaced photo shows up quickly.
    const img = [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }];
    return [{ source: '/:file(.+\\.(?:jpg|jpeg|png|webp|svg|ico))', headers: img }];
  },
};
