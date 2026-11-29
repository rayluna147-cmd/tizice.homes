import { SITE, canonicalUrl } from './site';

export interface BreadcrumbItem {
  name: string;
  href: string;
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: `${SITE.brand}｜${SITE.brandZh}`,
    alternateName: SITE.brand,
    url: SITE.url,
    logo: `${SITE.url}/favicon.svg`,
    description: SITE.defaultDescription,
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${SITE.brand}｜${SITE.brandZh}`,
    url: SITE.url,
    inLanguage: SITE.lang,
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE.url}/search/?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: canonicalUrl(item.href),
    })),
  };
}

export function buildArticleSchema(params: {
  title: string;
  description: string;
  pathname: string;
  publishedAt: string;
  updatedAt: string;
  author?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.title,
    description: params.description,
    url: canonicalUrl(params.pathname),
    inLanguage: SITE.lang,
    datePublished: params.publishedAt,
    dateModified: params.updatedAt,
    author: {
      '@type': 'Organization',
      name: params.author ?? `${SITE.brand} 编辑部`,
      url: `${SITE.url}/about/`,
    },
    publisher: {
      '@type': 'Organization',
      name: `${SITE.brand}｜${SITE.brandZh}`,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE.url}/favicon.svg`,
      },
    },
  };
}

export function buildFaqSchema(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildSoftwareSchema(params: {
  name: string;
  description: string;
  operatingSystem: string;
  pathname: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: params.name,
    description: params.description,
    applicationCategory: 'NetworkingApplication',
    operatingSystem: params.operatingSystem,
    url: canonicalUrl(params.pathname),
  };
}
