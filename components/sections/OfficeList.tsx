import { siteConfig } from "@/data/site";

interface OfficeListProps {
  title: string;
}

export default function OfficeList({ title }: OfficeListProps) {
  return (
    <section className="mx-auto mb-20 w-full max-w-6xl rounded-2xl px-4 py-20 md:px-8">
      <h2 className="mb-8 text-left text-3xl uppercase text-forest md:text-4xl">{title}</h2>
      <div className="my-12 md:my-20" />
      {siteConfig.offices.map((office, index) => (
        <div key={office.city}>
          <div className={`border-t border-[#bfc7c2] ${index === 0 ? "mb-10" : "my-12 md:my-20"}`} />
          <div className="flex w-full max-w-5xl flex-col items-end justify-start pb-12 md:relative md:flex-row md:items-center">
            <span className="relative block w-full max-w-full select-none break-words text-left text-4xl font-medium uppercase leading-none tracking-brand text-forest sm:text-6xl md:text-7xl lg:text-[120px] xl:text-[150px] xl:leading-[150px]">
              {office.city}
            </span>
            <span className="mt-2 block w-full pr-2 text-right text-base font-semibold uppercase text-forest md:hidden">
              {office.country}
            </span>
            <span className="absolute bottom-0 right-0 hidden min-w-[120px] pr-8 text-2xl font-semibold uppercase text-forest md:block">
              {office.country}
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
