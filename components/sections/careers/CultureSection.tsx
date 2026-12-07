import ValueCard from "@/components/sections/careers/ValueCard";
import { cultureDifferentiators, cultureValues } from "@/data/careers";

export default function CultureSection() {
  return (
    <section className="mb-20 md:mb-28">
      <h2 className="mb-10 text-center text-2xl font-medium tracking-tight text-forest uppercase xs:text-3xl md:mb-12 md:text-4xl lg:text-[64px] lg:leading-[79px]">
        Our culture
      </h2>
      <div className="mx-auto mb-12 max-w-4xl text-center">
        <p className="mb-8 text-base text-forest md:text-lg md:font-medium">
          We work with people who have H.E.A.R.T:
        </p>
        <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {cultureValues.map((value) => (
            <ValueCard key={value.title} {...value} />
          ))}
        </div>
        <h3 className="mb-6 text-xl font-bold text-forest uppercase md:text-2xl">
          Why we&apos;re different
        </h3>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {cultureDifferentiators.map((item) => (
            <ValueCard key={item.title} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
}
