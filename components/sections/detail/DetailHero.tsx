import type React from "react";

interface DetailHeroProps {
  eyebrow?: React.ReactNode;
  /** Breadcrumb trail shown above everything else, e.g. <PageBreadcrumb />. */
  breadcrumb?: React.ReactNode;
  title: string;
  lead: string;
  /** Buttons or links shown under the lead. */
  children?: React.ReactNode;
}

/** Page header shared by the CodeGuard, scan, service and case pages. */
export default function DetailHero({
  eyebrow,
  breadcrumb,
  title,
  lead,
  children,
}: DetailHeroProps) {
  return (
    <section className="w-full bg-mist pt-16 pb-10 md:pt-24 md:pb-16">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        {breadcrumb && <div className="mb-8 md:mb-10">{breadcrumb}</div>}
        {eyebrow && (
          <p className="mb-6 text-sm font-medium tracking-wide text-slate-green uppercase md:text-base">
            {eyebrow}
          </p>
        )}
        <h1 className="mb-6 max-w-5xl text-left text-[28px] leading-[1.05] font-medium tracking-tight break-words text-evergreen uppercase sm:text-4xl md:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="max-w-3xl text-lg text-evergreen md:text-xl">{lead}</p>
        {children && <div className="mt-8 flex flex-col gap-4">{children}</div>}
      </div>
    </section>
  );
}
