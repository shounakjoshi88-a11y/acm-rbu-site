import { body } from "@/generated/professional";

/**
 * The professional theme keeps its markup in themes/professional/index.html.
 * The generator extracts that body, so the theme file stays the single source
 * of truth for both the standalone page and this React route.
 */
export default function ProfessionalPage() {
  return <div className="professional" dangerouslySetInnerHTML={{ __html: body }} />;
}
