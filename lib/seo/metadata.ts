import type { Metadata } from "next";
import { SITE } from "@/data/site";

interface PageMeta {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}

export function buildMetadata({ title, description, path, noindex }: PageMeta): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "website",
      locale: SITE.locale,
      siteName: SITE.name,
      title,
      description,
      url: path,
      images: [{ url: "/images/danil-bashirov.jpg", width: 640, height: 640, alt: "Danil Bashirov" }],
    },
    twitter: { card: "summary_large_image", title, description },
  };
}
