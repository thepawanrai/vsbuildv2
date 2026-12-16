import { useEffect } from 'react';
import { SITE_CONFIG } from '../data/siteConfig';

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

interface SeoHeadProps {
  title: string;
  description: string;
  path: string;
  breadcrumbs?: BreadcrumbSchemaItem[];
  serviceSchema?: {
    name: string;
    description: string;
    serviceType: string;
  };
  faqSchema?: { question: string; answer: string }[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoHead({
  title,
  description,
  path,
  breadcrumbs,
  serviceSchema,
  faqSchema,
}: SeoHeadProps) {
  useEffect(() => {
    const origin = window.location.origin;
    const canonicalUrl = `${origin}${path}`;

    document.title = title;
    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);

    let canonicalLink = document.querySelector(
      'link[rel="canonical"]',
    ) as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    // Structured Data (strictly confirmed business facts only)
    const graph: Record<string, unknown>[] = [
      {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: SITE_CONFIG.brandName,
        legalName: SITE_CONFIG.legalName,
        url: origin,
        logo: `${origin}${SITE_CONFIG.logoPath}`,
        telephone: SITE_CONFIG.phoneDisplay,
        email: SITE_CONFIG.email,
        sameAs: [
          'https://www.facebook.com/VSBuildscape/',
          'https://www.instagram.com/vsbuildscape',
          'https://www.youtube.com/@VSBuildscape',
        ],
        founder: {
          '@type': 'Person',
          name: SITE_CONFIG.founderName,
          jobTitle: 'Founder & CEO',
        },
        areaServed: {
          '@type': 'City',
          name: SITE_CONFIG.city,
          containedInPlace: {
            '@type': 'State',
            name: SITE_CONFIG.state,
          },
        },
      },
      {
        '@type': 'LocalBusiness',
        '@id': `${origin}/#localbusiness`,
        name: SITE_CONFIG.brandName,
        url: origin,
        image: `${origin}${SITE_CONFIG.heroImage}`,
        telephone: SITE_CONFIG.phoneDisplay,
        email: SITE_CONFIG.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE_CONFIG.streetAddress,
          addressLocality: SITE_CONFIG.city,
          addressRegion: SITE_CONFIG.state,
          addressCountry: 'IN',
        },
      },
    ];

    if (breadcrumbs && breadcrumbs.length > 0) {
      graph.push({
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: `${origin}${crumb.path}`,
        })),
      });
    }

    if (serviceSchema) {
      graph.push({
        '@type': 'Service',
        name: serviceSchema.name,
        description: serviceSchema.description,
        serviceType: serviceSchema.serviceType,
        provider: { '@id': `${origin}/#organization` },
        areaServed: {
          '@type': 'City',
          name: SITE_CONFIG.city,
        },
      });
    }

    if (faqSchema && faqSchema.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: faqSchema.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      });
    }

    const scriptId = 'vs-buildscape-jsonld';
    let scriptEl = document.getElementById(
      scriptId,
    ) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }
    scriptEl.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': graph,
    });
  }, [title, description, path, breadcrumbs, serviceSchema, faqSchema]);

  return null;
}
