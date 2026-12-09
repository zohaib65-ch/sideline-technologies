import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import LabeledNote from "@/components/sections/codeguard/LabeledNote";
import DataTable from "@/components/sections/detail/DataTable";
import NumberedCards from "@/components/sections/detail/NumberedCards";
import PointList from "@/components/sections/detail/PointList";
import SectionHeading from "@/components/sections/detail/SectionHeading";
import { codeguardContent } from "@/data/codeguard";
import type { Locale } from "@/lib/i18n";

/** How it works, the proof, the five modules and the three fixing routes. */
export default function CodeGuardService({ locale }: { locale: Locale }) {
  const c = codeguardContent[locale];
  const { process, proof, modules, routes } = c;

  return (
    <>
      <section id="werkt" className="w-full scroll-mt-24 py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
          <SectionHeading title={process.title} text={process.text} />
          <NumberedCards
            items={process.steps}
            columns={2}
            metaAfterTitle
            titleClassName="text-xl md:text-[22px]"
          />
          <div className="mt-6 grid grid-cols-1 items-center gap-6 md:grid-cols-2">
            <p className="text-lg font-medium text-evergreen md:text-xl">{process.nothingNote}</p>
            <LabeledNote note={process.teamCost} />
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-16 md:py-24">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-2">
          <div>
            <SectionHeading title={proof.title} />
            <PointList items={proof.points} />
          </div>
          <div className="flex flex-col gap-6">
            <Card className="flex-1 gap-4 rounded-2xl border-line-light bg-cloud shadow-none">
              <CardHeader>
                <CardTitle className="text-xs font-semibold tracking-wide text-slate-green uppercase">
                  {proof.scorecard.label}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col justify-between gap-6">
                <dl className="divide-y divide-line-light">
                  {proof.scorecard.rows.map((row) => (
                    <div key={row.label} className="flex justify-between py-3 text-base">
                      <dt className="font-medium text-evergreen">{row.label}</dt>
                      <dd className="text-slate-green">{row.verdict}</dd>
                    </div>
                  ))}
                </dl>
                <ul className="flex flex-col gap-2 text-sm text-evergreen">
                  {proof.scorecard.findings.map((finding) => (
                    <li key={finding} className="rounded-xl border border-line-light bg-white p-4">
                      {finding}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            <LabeledNote note={proof.realFinding} />
          </div>
        </div>
      </section>

      <section className="w-full py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
          <SectionHeading title={modules.title} />
          <NumberedCards
            items={modules.items.map((item) => ({
              ...item,
              extra: <p className="font-medium text-evergreen">{item.deliverable}</p>,
            }))}
            titleClassName="text-[18px] tracking-[.01em]"
          />
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <LabeledNote note={modules.why} />
            <LabeledNote note={modules.combined} />
          </div>
          <h3 className="mt-16 mb-6 text-[clamp(22px,2.8vw,36px)] font-medium text-evergreen uppercase">
            {modules.comboTitle}
          </h3>
          <DataTable table={modules.combos} caption={modules.comboTitle} />
          <div className="mt-6 flex max-w-4xl flex-col gap-4 text-base text-slate-green">
            <p>{modules.runNote}</p>
            <p>{modules.devNote}</p>
          </div>
        </div>
      </section>

      <section id="herstel" className="w-full scroll-mt-24 bg-abyss py-16 md:py-24">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
          <SectionHeading tone="dark" title={routes.title} text={routes.text} />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {routes.items.map((route) => (
              <Card
                key={route.title}
                className="gap-4 rounded-2xl border-line-dark bg-transparent text-mint shadow-none"
              >
                <CardHeader>
                  <CardTitle className="text-xl font-medium text-white md:text-[22px]">
                    <h3>{route.title}</h3>
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-4 text-base">
                  <p className="flex-1">{route.text}</p>
                  <dl className="flex flex-col gap-2 text-sm">
                    <div>
                      <dt>
                        <Badge variant="outline" className="border-line-dark text-sage uppercase">
                          {routes.followsLabel}
                        </Badge>
                      </dt>
                      <dd className="mt-1 text-white">{route.follows}</dd>
                    </div>
                    <div>
                      <dt>
                        <Badge variant="outline" className="border-line-dark text-sage uppercase">
                          {routes.doneLabel}
                        </Badge>
                      </dt>
                      <dd className="mt-1 text-white">{route.done}</dd>
                    </div>
                  </dl>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-1 gap-8 border-t border-line-dark pt-12 lg:grid-cols-2">
            <SectionHeading
              as="h3"
              tone="dark"
              eyebrow={routes.architecture.eyebrow}
              title={routes.architecture.title}
              text={routes.architecture.text}
            />
            <div className="flex flex-col gap-6">
              <LabeledNote note={routes.architecture.why} tone="dark" />
              <p className="text-sm text-seafoam">{routes.architecture.note}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
