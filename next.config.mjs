const DIENST = process.env.BAU === 'dienst';

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: DIENST ? 'standalone' : 'export',
  ...(DIENST ? { pageExtensions: ['dienst.tsx', 'dienst.ts', 'tsx', 'ts'] } : {}),
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline'",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob:",
              "font-src 'self' data:",
              "connect-src 'self'",
              "frame-ancestors 'none'",
              "base-uri 'self'",
              "form-action 'self'",
              "object-src 'none'",
              'upgrade-insecure-requests',
            ].join('; '),
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            // ⚠️ Wirksam ist dieser Header NICHT: der `djouhri.de`-Block in der
            // Caddyfile auf dem Edge-Server setzt Strict-Transport-Security selbst
            // und überschreibt ihn. Beide Werte werden deshalb gleich gehalten
            // (2 Jahre, includeSubDomains), wer hier ändert, muss auch Caddy
            // ändern, sonst driften Code und Auslieferung auseinander.
            // Bewusst OHNE `preload`: die Aufnahme in die Browser-Preload-Liste
            // ist praktisch unumkehrbar und bindet alle *.djouhri.de dauerhaft an
            // HTTPS. Solange die Einreichung bei hstspreload.org nicht ansteht,
            // wäre die Direktive eine Absichtserklärung ohne Wirkung.
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains',
          },
          { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
          { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' },
        ],
      },
      {
        // Statische Build-Zeit-Screenshots (public/previews) sind unveränderlich
        // pro Deploy; Next serviert public/ sonst mit max-age=0. Lang + immutable
        // cachen (neue Screenshots kommen mit neuem Deploy, nicht per URL-Änderung).
        source: '/previews/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/.well-known/security.txt',
        destination: '/security.txt',
        permanent: true,
      },
      // Seiten-Merge: /stack + /uses + /stats -> /toolbox.
      { source: '/stack', destination: '/toolbox', permanent: true },
      { source: '/uses', destination: '/toolbox', permanent: true },
      { source: '/stats', destination: '/toolbox', permanent: true },

      { source: '/de/notizen/tausend-warnungen-vierundsechzig-ursachen', destination: '/de/notizen', permanent: true },
      { source: '/en/notes/tausend-warnungen-vierundsechzig-ursachen', destination: '/en/notes', permanent: true },
      { source: '/de/notizen/speicher-voll-und-keiner-sagte-es', destination: '/de/notizen', permanent: true },
      { source: '/en/notes/speicher-voll-und-keiner-sagte-es', destination: '/en/notes', permanent: true },
      { source: '/de/notizen/alarme-die-nie-feuern-konnten', destination: '/de/notizen', permanent: true },
      { source: '/en/notes/alarme-die-nie-feuern-konnten', destination: '/en/notes', permanent: true },
      { source: '/de/notizen/ausgesperrt-aus-dem-eigenen-netz', destination: '/de/notizen', permanent: true },
      { source: '/en/notes/ausgesperrt-aus-dem-eigenen-netz', destination: '/en/notes', permanent: true },
      { source: '/de/notizen/multi-user-nachruesten', destination: '/de/notizen', permanent: true },
      { source: '/en/notes/multi-user-nachruesten', destination: '/en/notes', permanent: true },
      { source: '/de/jetzt', destination: '/de/projekte', permanent: true },
      { source: '/en/now', destination: '/en/projects', permanent: true },
      // Die beiden unpräfixierten Altadressen zeigten bis hierher auf `/jetzt`.
      { source: '/now', destination: '/de/projekte', permanent: true },
      { source: '/aktuell', destination: '/de/projekte', permanent: true },
      { source: '/notizen', destination: '/de/notizen', permanent: true },
      // Der alte Feed lag ohne Sprachpräfix; Abonnenten von damals landen im deutschen.
      { source: '/feed.xml', destination: '/de/feed.xml', permanent: true },

      { source: '/de/entwurf', destination: '/de', permanent: true },
      { source: '/en/entwurf', destination: '/en', permanent: true },
      { source: '/entwurf', destination: '/de', permanent: true },

      { source: '/de/uber-mich', destination: '/de/kontakt', permanent: true },
      { source: '/en/about', destination: '/en/contact', permanent: true },
      { source: '/en/uber-mich', destination: '/en/contact', permanent: true },

      { source: '/de/projekte/finanzen', destination: '/de/projekte', permanent: true },
      { source: '/en/projects/finanzen', destination: '/en/projects', permanent: true },

      { source: '/de/projekte/concierge', destination: '/de/projekte/lokale-ki', permanent: true },
      { source: '/en/projects/concierge', destination: '/en/projects/lokale-ki', permanent: true },
      { source: '/de/projekte/modell-vermittlung', destination: '/de/projekte/lokale-ki', permanent: true },
      { source: '/en/projects/modell-vermittlung', destination: '/en/projects/lokale-ki', permanent: true },
      { source: '/de/projekte/wissens-foederation', destination: '/de/projekte/wissen', permanent: true },
      { source: '/en/projects/wissens-foederation', destination: '/en/projects/wissen', permanent: true },
      { source: '/de/projekte/offline-wissen', destination: '/de/projekte/wissen', permanent: true },
      { source: '/en/projects/offline-wissen', destination: '/en/projects/wissen', permanent: true },
      { source: '/de/projekte/bibliothek', destination: '/de/projekte/wissen', permanent: true },
      { source: '/en/projects/bibliothek', destination: '/en/projects/wissen', permanent: true },
      { source: '/de/projekte/edge-hosting', destination: '/de/projekte/homelab', permanent: true },
      { source: '/en/projects/edge-hosting', destination: '/en/projects/homelab', permanent: true },
      { source: '/de/projekte/defense-in-depth', destination: '/de/projekte', permanent: true },
      { source: '/en/projects/defense-in-depth', destination: '/en/projects', permanent: true },
      { source: '/de/projekte/homelab-sentinel', destination: '/de/projekte', permanent: true },
      { source: '/en/projects/homelab-sentinel', destination: '/en/projects', permanent: true },
      { source: '/de/projekte/spielserver', destination: '/de/projekte', permanent: true },
      { source: '/en/projects/spielserver', destination: '/en/projects', permanent: true },
      { source: '/de/projekte/marktwatch', destination: '/de/projekte', permanent: true },
      { source: '/en/projects/marktwatch', destination: '/en/projects', permanent: true },
    ];
  },
};

export default nextConfig;
