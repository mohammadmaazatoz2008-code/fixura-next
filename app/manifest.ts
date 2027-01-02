import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Fixura — Home Maintenance in Dubai',
    short_name: 'Fixura',
    description: 'Home maintenance, repairs, renovation, cleaning, moving and CCTV across Dubai.',
    start_url: '/',
    display: 'browser',
    lang: 'en-AE',
    background_color: '#ffffff',
    theme_color: '#151715',
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
