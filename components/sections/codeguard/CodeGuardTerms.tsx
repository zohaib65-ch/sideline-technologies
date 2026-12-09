import Link from "next/link";
import { BadgeCheck } from "lucide-react";

import LabeledNote from "@/components/sections/codeguard/LabeledNote";
import DataTable from "@/components/sections/detail/DataTable";
import PointList from "@/components/sections/detail/PointList";
import SectionHeading from "@/components/sections/detail/SectionHeading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { codeguardContent } from "@/data/codeguard";
import { localeHref, pagePaths, type Locale } from "@/lib/i18n";

/** Existing tools, agreements and pricing. */
export default function CodeGuardTerms({ locale }: { locale: Locale }) {
  const { tools, agreements, pricing } = codeguardContent[locale];

  return (
    <>
      <section className="w-full py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
          <SectionHeading title={tools.title} text={tools.text} />
          <DataTable table={tools.table} caption={tools.title} />
          <p className="mt-6 max-w-4xl text-base text-slate-green">
            <strong className="font-semibold text-evergreen">{tools.note.title}</strong>{" "}
            {tools.note.text}
          </p>
        </div>
      </section>

      <section id="afspraken" className="w-full scroll-mt-24 bg-white py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
          <SectionHeading title={agreements.title} text={agreements.text} />
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
            {agreements.groups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-6 text-xl font-medium text-evergreen uppercase md:text-2xl">
                  {group.title}
                </h3>
                <PointList items={group.items} />
              </div>
            ))}
          </div>
          <h3 className="mt-16 mb-6 text-xl font-medium text-evergreen uppercase md:text-2xl">
            {agreements.incidents.title}
          </h3>
          <DataTable table={agreements.incidents.table} caption={agreements.incidents.title} />
          <div className="mt-16 max-w-4xl">
            <SectionHeading
              as="h3"
              title={agreements.verifiable.title}
              text={agreements.verifiable.description}
            />
          </div>
        </div>
      </section>

      <section id="prijs" className="w-full scroll-mt-24 py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
          <SectionHeading title={pricing.title} text={pricing.text} />
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Card className="gap-6 rounded-2xl border-0 bg-abyss text-mint shadow-none">
              <CardHeader className="gap-2">
                <p className="text-xs font-semibold tracking-wide text-sage uppercase">
                  {pricing.offerLabel}
                </p>
                <CardTitle className="text-3xl font-medium text-white uppercase">
                  <h3>{pricing.offerTitle}</h3>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-6">
                <PointList items={pricing.offerItems} tone="dark" />
              </CardContent>
            </Card>
            <div className="flex flex-col gap-8">
              <LabeledNote note={pricing.guarantee} />
              <dl className="flex flex-1 flex-col justify-between divide-y divide-line rounded-2xl bg-white px-6 py-2 md:px-8">
                {pricing.prices.map((price) => (
                  <div key={price.label} className="flex justify-between gap-4 py-4 text-base">
                    <dt className="font-medium text-evergreen">{price.label}</dt>
                    <dd className="text-right text-slate-green">{price.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <ul className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {pricing.bands.map((band, index) => (
              <li key={band.title} className="rounded-2xl bg-white p-6">
                <h3 className="mb-2 text-lg font-medium text-evergreen uppercase md:text-xl">
                  {band.title}
                </h3>
                <p className="text-sm text-slate-green">{band.description}</p>
                {/* As in the reference, only the largest band carries this line. */}
                {index === pricing.bands.length - 1 && (
                  <p className="mt-4 flex items-baseline justify-between gap-4 border-t border-line-light pt-3 text-xs">
                    <span className="text-evergreen">{pricing.bandsExtra.label}</span>
                    <span className="shrink-0 font-semibold text-evergreen">
                      {pricing.bandsExtra.text}
                    </span>
                  </p>
                )}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-green">{pricing.bandsNote}</p>
        </div>
      </section>
    </>
  );
}

/** The free-scan call to action (after the questions, as in the reference). */
export function CodeGuardScanBlock({ locale }: { locale: Locale }) {
  const { scanBlock } = codeguardContent[locale];
  return (
    <section className="w-full bg-abyss py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <SectionHeading
          tone="dark"
          eyebrow={scanBlock.eyebrow}
          title={scanBlock.title}
          text={scanBlock.text}
        />
        <Button
          asChild
          size="pill"
          className="rounded-full bg-white py-3 text-base text-evergreen hover:bg-mint"
        >
          <Link href={localeHref(locale, pagePaths.scan)}>
            <BadgeCheck aria-hidden="true" />
            {scanBlock.button}
          </Link>
        </Button>
      </div>
    </section>
  );
}
