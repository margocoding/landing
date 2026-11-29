import { SITE, activeContacts } from "@/data/site";
import type { Project } from "@/data/projects";

export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Экранируем "<", чтобы данные не могли закрыть тег script
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const personLd = () => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: SITE.role,
  url: SITE.url,
  sameAs: activeContacts()
    .map((c) => c.href as string)
    .filter((h) => h.startsWith("http")),
});

export const websiteLd = () => ({
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: `${SITE.name} — ${SITE.role}`,
  url: SITE.url,
  inLanguage: "ru",
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: `${SITE.url}${it.path}`,
  })),
});

export const projectLd = (p: Project) => ({
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: p.title,
  description: p.summary,
  url: `${SITE.url}/projects/${p.slug}`,
  creator: { "@type": "Person", name: SITE.name },
  ...(p.url ? { sameAs: p.url } : {}),
});
