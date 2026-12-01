import { absoluteUrl, site } from "./site";
import { personLd } from "./authors";
import { PILLARS } from "./hubs";
import type { Company, Post } from "./posts";

const COMPANY_ENTITIES: Record<Company, { name: string; url: string }> = {
  google: { name: "Google", url: "https://www.google.com" },
  meta: { name: "Meta", url: "https://www.meta.com" },
  amazon: { name: "Amazon", url: "https://www.amazon.com" },
  microsoft: { name: "Microsoft", url: "https://www.microsoft.com" },
  apple: { name: "Apple", url: "https://www.apple.com" },
  openai: { name: "OpenAI", url: "https://openai.com" },
};

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.publisher.url}/#organization`,
  name: site.publisher.name,
  url: site.publisher.url,
  logo: absoluteUrl("/icon.svg"),
  sameAs: [...site.publisher.sameAs],
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: "en",
  publisher: { "@id": `${site.publisher.url}/#organization` },
};

export function articleLd(post: Post) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date.toISOString(),
    dateModified: (post.updated ?? post.date).toISOString(),
    author: personLd(post.author),
    publisher: {
      "@type": "Organization",
      name: site.publisher.name,
      url: site.publisher.url,
      logo: { "@type": "ImageObject", url: absoluteUrl("/icon.svg") },
    },
    image: [post.cover ? absoluteUrl(post.cover) : absoluteUrl(`/blog/${post.slug}/opengraph-image`)],
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
      ...(post.reviewedBy ? { reviewedBy: personLd(post.reviewedBy) } : {}),
    },
    url,
    keywords: [...post.keywords, ...post.tags].join(", "),
    articleSection: post.pillar ? PILLARS[post.pillar].label : post.tags[0],
    ...(post.company.length
      ? { about: post.company.map((f) => ({ "@type": "Organization", ...COMPANY_ENTITIES[f] })) }
      : {}),
    inLanguage: "en",
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function profilePageLd(byline: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: absoluteUrl(path),
    mainEntity: personLd(byline),
  };
}

export function itemListLd(name: string, items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  };
}
