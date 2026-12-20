/** @type {import('next').NextConfig} */
console.log('Node.js version:', process.version);
const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: '4.5mb',
    },
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      { hostname: 'images.unsplash.com' },
      { hostname: 'lh3.googleusercontent.com' },
      { hostname: 'scontent.cdninstagram.com' },
      { hostname: 'scontent.fyto3-1.fna.fbcdn.net' },
      { hostname: 'a.allegroimg.com' },
      { hostname: 'assets.allegrostatic.com' },
      { hostname: 'scontent-ams4-1.cdninstagram.com' },
      { hostname: 'live.staticflickr.com' },
      { hostname: 'an-artist.store' },
      { hostname: 'www.flickr.com' },
      { hostname: '*.public.blob.vercel-storage.com' },
      { hostname: 'dl.dropboxusercontent.com' },
      { hostname: 'www.dropbox.com' },
      { hostname: 'play.google.com' },
      { hostname: 'anartist.turskyi.com' },
      { hostname: '*.anartist.turskyi.com' },
      { hostname: 'uk.anartist.turskyi.com' },
      { hostname: 'pl.anartist.turskyi.com' },
      { hostname: 'en.anartist.turskyi.com' },
      { hostname: 'es.anartist.turskyi.com' },
      { hostname: 'anna-ecommerce.web.app' },
    ],
  },
};

export default nextConfig;
