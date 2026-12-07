import { siteConfig } from "@/data/site";

interface OfficeListProps {
  title: string;
}

export default function OfficeList({ title }: OfficeListProps) {
  return (
    <section className="mx-auto w-full max-w-6xl rounded-2xl px-4 py-20 md:px-8">
      <h2 className="mb-8 text-left text-3xl text-forest uppercase md:text-4xl">{title}</h2>
      <div className="my-12 md:my-20" />
      {siteConfig.offices.map((office, index) => (
        <div key={office.city}>
          <div
            className={`border-t border-[#bfc7c2] ${index === 0 ? "mb-10" : "my-12 md:my-20"}`}
          />
          <div className="flex w-full max-w-5xl flex-col items-end justify-start pb-12 md:relative md:flex-row md:items-center">
            <span className="relative block w-full max-w-full text-left text-4xl leading-none font-medium tracking-brand break-words text-forest uppercase select-none sm:text-6xl md:text-7xl lg:text-[120px] xl:text-[150px] xl:leading-[150px]">
              {office.city}
            </span>
            <span className="mt-2 block w-full pr-2 text-right text-base font-semibold text-forest uppercase md:hidden">
              {office.country}
            </span>
            <span className="absolute right-0 bottom-0 hidden min-w-[120px] pr-8 text-2xl font-semibold text-forest uppercase md:block">
              {office.country}
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}
