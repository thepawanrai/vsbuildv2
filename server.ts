import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { apiErrorHandler, securityHeaders } from './server/middleware.ts';
import { apiRouter } from './server/routes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITEMAP_PATHS = [
  '/',
  '/about-us',
  '/services',
  '/services/architecture',
  '/services/residential-construction',
  '/services/renovation-remodeling',
  '/services/interior-design',
  '/services/real-estate',
  '/projects',
  '/projects/gomti-nagar-modern-villa-concept',
  '/projects/hazratganj-heritage-remodel-concept',
  '/projects/sushant-golf-city-interiors-concept',
  '/projects/indira-nagar-architectural-blueprint-concept',
  '/projects/amar-shaheed-path-residence-mandate-concept',
  '/gallery',
  '/team',
  '/blog',
  '/blog/planning-residential-construction-with-material-lucknow',
  '/blog/architectural-space-planning-before-you-build',
  '/blog/home-renovation-structural-and-interior-upgrades',
  '/blog/understanding-real-estate-mandates-lucknow',
  '/testimonials',
  '/faqs',
  '/careers',
  '/refer-and-earn',
  '/channel-partner',
  '/visiting-card',
  '/contact-us',
  '/legal',
  '/privacy-policy',
  '/terms-and-conditions',
  '/cancellation-policy',
];

async function createApp() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';
  const port = Number(process.env.PORT) || 3000;

  app.set('trust proxy', 1);
  app.use(securityHeaders);
  app.use(express.json({ limit: '64kb' }));
  app.use(express.urlencoded({ extended: false, limit: '64kb' }));

  // Dynamic XML Sitemap
  app.get('/sitemap.xml', (req, res) => {
    const configuredUrl = process.env.APP_URL?.trim();
    const baseUrl =
      configuredUrl && configuredUrl !== 'MY_APP_URL'
        ? configuredUrl.replace(/\/+$/, '')
        : `${req.protocol}://${req.get('host')}`;

    const urls = SITEMAP_PATHS.map(
      (routePath) =>
        `  <url>\n    <loc>${baseUrl}${routePath}</loc>\n    <changefreq>${routePath === '/' ? 'weekly' : 'monthly'}</changefreq>\n    <priority>${routePath === '/' ? '1.0' : routePath.startsWith('/services') ? '0.9' : '0.8'}</priority>\n  </url>`,
    ).join('\n');

    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    );
  });

  // API Routes (never intercepted by frontend fallback)
  app.use('/api', apiRouter);
  app.use('/api', (_req, res) => {
    res.status(404).json({
      ok: false,
      code: 'NOT_FOUND',
      message: 'Requested API endpoint does not exist.',
    });
  });

  if (isProd) {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      }),
    );
    app.use(
      express.static(distDir, {
        maxAge: '1h',
        index: false,
      }),
    );

    // SPA fallback for React Router routes
    app.get('*', (_req, res, next) => {
      const indexFile = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexFile)) {
        res.status(500).send('Production build not found. Run npm run build.');
        return;
      }
      res.setHeader('Cache-Control', 'no-cache');
      res.sendFile(indexFile, (err) => {
        if (err) next(err);
      });
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.use(apiErrorHandler);

  app.listen(port, '0.0.0.0', () => {
    console.log(
      `VS Buildscape server listening on http://0.0.0.0:${port} (${isProd ? 'production' : 'development'})`,
    );
  });
}

createApp().catch((err) => {
  console.error('Failed to start VS Buildscape server:', err);
  process.exit(1);
});
