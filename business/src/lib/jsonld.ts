import type { FaqItem } from './faq.ts';
import type { Post } from './posts.ts';
import { AUTHOR_URL, HUB_URL, SITE_NAME, SITE_TAGLINE } from './site.ts';

const CONTEXT = 'https://schema.org';

export function webSiteJsonLd(): Record<string, unknown> {
  return {
    '@context': CONTEXT,
    '@type': 'WebSite',
    name: SITE_NAME,
    url: HUB_URL,
    description: SITE_TAGLINE,
    inLanguage: 'en-IN',
  };
}

export function articleJsonLd(post: Post, url: string): Record<string, unknown> {
  return {
    '@context': CONTEXT,
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    url,
    mainEntityOfPage: url,
    datePublished: post.published,
    dateModified: post.updated,
    inLanguage: 'en-IN',
    author: { '@type': 'Person', name: post.author, url: AUTHOR_URL },
    publisher: { '@type': 'Organization', name: 'Oriz', url: 'https://oriz.in/' },
    citation: post.sources,
  };
}

export function faqJsonLd(items: readonly FaqItem[]): Record<string, unknown> {
  return {
    '@context': CONTEXT,
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
