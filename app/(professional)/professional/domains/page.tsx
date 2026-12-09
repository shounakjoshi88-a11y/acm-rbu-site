import type { Metadata } from "next";
import { body, metadata as pageMeta } from "@/generated/professional-domains";
import ThemeBody from "@/components/professional/ThemeBody";
import { subPageMetadata } from "@/components/professional/subpage-metadata";

export const metadata: Metadata = subPageMetadata("domains", pageMeta);

export default function Page() {
  return <ThemeBody body={body} />;
}
