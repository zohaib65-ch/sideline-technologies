import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { featuredProjects } from "@/data/projects";

export default function FeaturedWork() {
  return (
    <section className="mx-auto w-full max-w-6xl bg-mist px-4 py-12 md:px-8 md:py-16">
      <div className="mb-6 md:mb-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <h2 className="mb-4 text-left text-2xl leading-tight break-words text-[#1a2b29] uppercase sm:text-3xl md:mb-0 md:text-4xl lg:text-5xl xl:text-[64px]">
            Explore our work
          </h2>
          <Button
            asChild
            variant="brand"
            className="mx-auto my-4 h-auto bg-black px-5 py-2 text-base hover:bg-gray-800 sm:text-lg md:mx-0 md:my-0 md:px-6 md:text-xl"
          >
            <Link href="/work">See All Work</Link>
          </Button>
        </div>
        <p className="mb-6 max-w-2xl text-left text-sm text-gray-700 sm:text-base md:mb-8 md:text-lg lg:mb-12">
          Browse our curated portfolio showcasing a diverse range of projects. From sleek designs to
          innovative solutions, find inspiration that aligns with your vision and business needs.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16">
        {featuredProjects.map((project, index) => (
          <article
            key={project.title}
            className="flex flex-col overflow-hidden rounded-2xl transition hover:shadow-xl"
          >
            <Link href="/work" className="group block h-full">
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={index === 0}
                  className="rounded-2xl object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between px-3 py-3 sm:px-4 sm:py-4">
                <div className="min-w-0 flex-1">
                  <h3 className="mb-1 text-left text-lg leading-tight break-words text-[#1a2b29] uppercase sm:text-xl md:text-2xl lg:text-3xl xl:text-[36px]">
                    {project.title}
                  </h3>
                  <p className="text-left text-xs text-gray-700 sm:text-sm">{project.category}</p>
                </div>
                <span className="ml-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black text-[#1a2b29] transition group-hover:bg-mint sm:h-12 sm:w-12">
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={2.5}
                    className="h-6 w-6 text-black sm:h-8 sm:w-8"
                  />
                </span>
              </div>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
