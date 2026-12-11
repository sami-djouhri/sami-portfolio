import type { MetadataRoute } from 'next';

import { ABOUT } from '@/lib/projects';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: `${ABOUT.name}, Infrastruktur & selbst betriebene Systeme`,
    short_name: 'sami.djouhri',
    description: 'Portfolio und Notizen: selbst gebaute und selbst betriebene Systeme.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#0b0c0e',
    theme_color: '#0b0c0e',
    lang: 'de',
    icons: [
      { src: '/icon', sizes: '64x64', type: 'image/png' },
      { src: '/apple-icon', sizes: '180x180', type: 'image/png' },
      { src: '/icon1', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon2', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}
