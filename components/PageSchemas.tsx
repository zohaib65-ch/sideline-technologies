import JsonLd from "@/components/JsonLd";
import type { Locale, PageKey } from "@/lib/i18n";
import { pageSchemas } from "@/lib/structured-data";

/** Breadcrumb, Service and CreativeWork JSON-LD for one page. */
export default function PageSchemas({ page, locale }: { page: PageKey; locale: Locale }) {
  return (
    <>
      {pageSchemas(page, locale).map((data, i) => (
        <JsonLd key={i} data={data} />
      ))}
    </>
  );
}
