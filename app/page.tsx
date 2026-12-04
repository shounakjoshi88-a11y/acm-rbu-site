import type { Metadata } from "next";
import ThemeHtml from "@/components/ThemeHtml";
import { body, styles, links, scripts, metadata as pageMeta } from "@/generated/classic";

export const metadata: Metadata = {
  title: pageMeta.title,
  description: pageMeta.description,
};

export default function ClassicPage() {
  return <ThemeHtml body={body} styles={styles} links={links} scripts={scripts} />;
}
