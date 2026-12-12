import type { Metadata, Viewport } from "next";
import { metadata as themeMeta } from "@/generated/professional";
import Motion from "@/components/professional/Motion";
import "../../../themes/professional/site.css";

const SITE = "https://acm-rbu-site.vercel.app";
const PAGE = `${SITE}/professional/`;
const CARD = "/professional/og-card.png";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: themeMeta.title,
  description: themeMeta.description,
  alternates: { canonical: "/professional/" },
  openGraph: {
    title: "ACM RBU Student Chapter",
    description: themeMeta.description,
    url: PAGE,
    siteName: "ACM RBU Student Chapter",
    type: "website",
    locale: "en_IN",
    images: [{ url: CARD, width: 1200, height: 630, alt: "ACM RBU Student Chapter on ACM blue" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ACM RBU Student Chapter",
    description: themeMeta.description,
    images: [CARD],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "ACM RBU Student Chapter",
  url: PAGE,
  logo: `${SITE}/media/acm-logo-200.png`,
  image: `${SITE}${CARD}`,
  description: themeMeta.description,
  foundingDate: "2018-10-18",
  email: "mailto:info@rbustudentchapter.acm.org",
  parentOrganization: {
    "@type": "College",
    name: "Ramdeobaba University, Nagpur",
    url: "https://rbunagpur.in/",
  },
  sameAs: [
    "https://www.instagram.com/acm_rbu/",
    "https://www.linkedin.com/company/acm-rbu-student-chapter",
  ],
};

export default function ProfessionalLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Motion />
      {children}
    </>
  );
}
