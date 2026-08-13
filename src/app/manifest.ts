import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Suraj Sah — F5 Engineer',
    short_name: 'Suraj Sah',
    description: 'Portfolio of Suraj Sah, F5 Engineer and application security specialist in Dubai.',
    start_url: '/',
    display: 'standalone',
    background_color: '#07090d',
    theme_color: '#07090d',
  };
}
