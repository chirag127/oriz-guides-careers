const CTX = 'https://schema.org';

export function articleJsonLd(a: {
  headline: string;
  description: string;
  url: string;
  datePublished: string;
  dateModified: string;
  authorName: string;
  image: string;
}): Record<string, unknown> {
  return {
    '@context': CTX,
    '@type': 'Article',
    headline: a.headline,
    description: a.description,
    url: a.url,
    mainEntityOfPage: a.url,
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    image: a.image,
    inLanguage: 'en-IN',
    author: { '@type': 'Person', name: a.authorName },
    publisher: { '@type': 'Organization', name: 'Oriz', url: 'https://oriz.in/' },
  };
}

export function faqPageJsonLd(
  items: readonly { question: string; answer: string }[],
): Record<string, unknown> {
  return {
    '@context': CTX,
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.question,
      acceptedAnswer: { '@type': 'Answer', text: i.answer },
    })),
  };
}

export function webSiteJsonLd(w: {
  name: string;
  url: string;
  description: string;
}): Record<string, unknown> {
  return { '@context': CTX, '@type': 'WebSite', inLanguage: 'en-IN', ...w };
}
