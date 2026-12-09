import type { Metadata } from "next";
import { metadata as themeMeta } from "@/generated/professional";
import "../../../themes/professional/site.css";

export const metadata: Metadata = {
  title: themeMeta.title,
  description: themeMeta.description,
};

export default function ProfessionalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
