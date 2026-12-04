import type { Metadata } from "next";
import { metadata as cityMeta } from "@/generated/city-fold";

export const metadata: Metadata = {
  title: cityMeta.title,
  description: cityMeta.description,
};

export default function CityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
