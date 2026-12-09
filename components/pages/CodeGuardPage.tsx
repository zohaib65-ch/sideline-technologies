import PageSchemas from "@/components/PageSchemas";
import JsonLd from "@/components/JsonLd";
import CodeGuardFaq from "@/components/sections/codeguard/CodeGuardFaq";
import CodeGuardIntro from "@/components/sections/codeguard/CodeGuardIntro";
import CodeGuardService from "@/components/sections/codeguard/CodeGuardService";
import CodeGuardTerms, { CodeGuardScanBlock } from "@/components/sections/codeguard/CodeGuardTerms";
import CtaBanner from "@/components/sections/CtaBanner";
import TalkSection from "@/components/sections/detail/TalkSection";
import { codeguardContent } from "@/data/codeguard";
import type { Locale } from "@/lib/i18n";
import { faqSchema } from "@/lib/structured-data";

export default function CodeGuardPage({ locale }: { locale: Locale }) {
  const c = codeguardContent[locale];
  return (
    <main className="min-h-screen w-full bg-mist">
      <PageSchemas page="codeguard" locale={locale} />
      <JsonLd data={faqSchema(locale, c.faqs)} />
      <CodeGuardIntro locale={locale} />
      <CodeGuardService locale={locale} />
      <CodeGuardTerms locale={locale} />
      <CodeGuardFaq locale={locale} />
      <CodeGuardScanBlock locale={locale} />
      <TalkSection locale={locale} text={c.talkText} note={c.capacityNote} />
      <CtaBanner spaced={false} locale={locale} />
    </main>
  );
}
