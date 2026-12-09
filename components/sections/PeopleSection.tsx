import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, UserRound } from "lucide-react";

import SectionHeading from "@/components/sections/detail/SectionHeading";
import { Button } from "@/components/ui/button";
import { localeHref, type Locale } from "@/lib/i18n";
import type { PeopleContent, Person } from "@/types/content";

/** Highlights "[...]" placeholder text the way the reference does. */
function WithPlaceholders({ text }: { text: string }) {
  return text.split(/(\[[^\]]+\])/).map((part, index) =>
    part.startsWith("[") ? (
      <span key={index} className="rounded-[3px] bg-[#FFF4D6] px-1 text-[#8A6D1F] normal-case">
        {part}
      </span>
    ) : (
      part
    )
  );
}

function PersonCard({ person }: { person: Person }) {
  // A card with only a text is a placeholder note, as in the reference.
  if (!person.name) {
    return (
      <li className="flex h-full flex-col rounded-2xl border border-line-light bg-white p-6 md:p-7">
        {person.text && (
          <p className="text-base text-slate-green">
            <WithPlaceholders text={person.text} />
          </p>
        )}
      </li>
    );
  }
  return (
    <li className="flex h-full flex-col gap-5 rounded-2xl border border-line-light bg-white p-6 transition-colors duration-300 hover:border-sage md:p-7">
      {person.photo ? (
        <Image
          src={person.photo}
          alt={person.name}
          width={96}
          height={96}
          className="size-20 rounded-full object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex size-20 items-center justify-center rounded-full bg-mint text-slate-green ring-1 ring-line-light"
        >
          <UserRound className="size-9" strokeWidth={1.5} />
        </span>
      )}
      <div className="flex flex-col gap-1">
        <h3 className="text-xl font-medium text-evergreen">
          <WithPlaceholders text={person.name} />
        </h3>
        {person.role && (
          <p className="text-xs font-medium tracking-wide text-slate-green uppercase">
            <WithPlaceholders text={person.role} />
          </p>
        )}
      </div>
      {person.text && <p className="text-base text-slate-green">{person.text}</p>}
    </li>
  );
}

/** Team block: a card per person (any number), an optional note and link buttons. */
export default function PeopleSection({
  locale,
  content,
}: {
  locale: Locale;
  content: PeopleContent;
}) {
  return (
    <section className="w-full py-16 md:py-24">
      <div className="mx-auto w-full max-w-6xl px-4 md:px-8">
        <SectionHeading title={content.title} />
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {content.members.map((person, index) => (
            <PersonCard key={`${person.name ?? "note"}-${index}`} person={person} />
          ))}
        </ul>
        {content.note && <p className="mt-6 text-sm text-slate-green">{content.note}</p>}
        {content.links.length > 0 && (
          <div className="mt-10 flex flex-wrap gap-3">
            {content.links.map((link, index) => (
              <Button
                key={link.href}
                asChild
                variant={index === 0 ? "brand" : "brand-outline"}
                size="pill"
                className="py-3 text-base"
              >
                <Link href={localeHref(locale, link.href)}>
                  {link.label}
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
