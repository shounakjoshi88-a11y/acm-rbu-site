import type { Metadata } from "next";

const SITE = "https://acm-rbu-site.vercel.app";

export function subPageMetadata(slug: string, meta: { title: string; description: string }): Metadata {
  const page = `${SITE}/professional/${slug}/`;
  return {
    metadataBase: new URL(SITE),
    title: meta.title,
    description: meta.description,
    alternates: { canonical: `/professional/${slug}/` },
    openGraph: {
      title: meta.title,
      description: meta.description,
      url: page,
      siteName: "ACM RBU Student Chapter",
      type: "article",
      images: ["/professional/og-card.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: ["/professional/og-card.png"],
    },
  };
}
