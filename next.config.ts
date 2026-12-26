import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  redirects() {
    return [
      {
        // Without a tag the path would match /notes/[id] with id "filter"
        source: '/notes/filter',
        destination: '/notes/filter/all',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
