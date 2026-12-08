import ClientStrip from "@/components/sections/ClientStrip";
import ProjectTeasers from "@/components/sections/detail/ProjectTeasers";
import SectionHeading from "@/components/sections/detail/SectionHeading";
import TalkSection from "@/components/sections/detail/TalkSection";
import AboutBlock from "@/components/sections/home/AboutBlock";
import CodeGuardBlock from "@/components/sections/home/CodeGuardBlock";
import Hero from "@/components/sections/home/Hero";
import ServicesOverview from "@/components/sections/ServicesOverview";
import { featuredCases, homeContent } from "@/data/home";
import { pagePaths, type Locale } from "@/lib/i18n";

export default function HomePage({ locale }: { locale: Locale }) {
  const t = homeContent[locale];
  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-mist">
      <Hero locale={locale} />

      <div className="mx-auto w-full max-w-6xl px-4 pt-12 md:px-8 md:pt-16">
        <ClientStrip locale={locale} />
      </div>

      <section id="services" className="w-full scroll-mt-24 pt-16 md:pt-24">
        <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
          <SectionHeading title={t.servicesTitle} />
          <ServicesOverview locale={locale} />
        </div>
      </section>

      <ProjectTeasers
        id="work"
        locale={locale}
        title={t.work.title}
        text={t.work.text}
        projects={featuredCases}
        columns={2}
        action={{ label: t.work.button, href: pagePaths.work }}
      />

      <CodeGuardBlock locale={locale} />
      <AboutBlock locale={locale} />
      <TalkSection id="start" locale={locale} title={t.start.title} text={t.start.text} showScan />
    </main>
  );
}
