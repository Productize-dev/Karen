"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { business } from "@/lib/business";
import { christmas } from "@/lib/seasonal";
import { heroImages } from "@/lib/work";
import { Snowflake, SnowfallBackdrop } from "@/components/harvest-accents";
import { Button } from "@/components/ui/button";

const SLIDE_MS = 3200;

export function HomeHero() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion || heroImages.length < 2) return;

    const id = window.setInterval(() => {
      setActive((current) => (current + 1) % heroImages.length);
    }, SLIDE_MS);

    return () => window.clearInterval(id);
  }, []);

  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(163,31,40,0.06),transparent_55%),radial-gradient(ellipse_at_bottom_right,rgba(47,93,74,0.08),transparent_50%)]"
        aria-hidden
      />
      <SnowfallBackdrop />

      <div className="relative mx-auto grid min-h-[min(88vh,920px)] max-w-6xl lg:grid-cols-2">
        <div className="relative z-10 flex flex-col justify-center px-4 py-14 md:py-20 lg:pr-12">
          <Snowflake
            tone="sage"
            className="absolute right-6 top-10 size-14 opacity-30 motion-safe:animate-float-soft md:size-16"
          />

          <p className="animate-fade-up font-[family-name:var(--font-script)] text-4xl text-cranberry sm:text-5xl md:text-6xl">
            {business.shortName}
          </p>
          <p className="animate-fade-up-delay mt-2 text-sm uppercase tracking-[0.28em] text-maple md:text-base">
            {christmas.eyebrow}
          </p>
          <h1 className="animate-fade-up-delay-2 mt-5 max-w-xl font-heading text-4xl leading-tight text-ink sm:text-5xl md:text-6xl lg:text-7xl">
            Residential & Commercial Cleaning in {business.primaryGeoPhrase}
          </h1>
          <p className="animate-fade-up-delay-3 mt-5 font-heading text-4xl leading-none text-cranberry sm:text-5xl md:text-6xl">
            {business.firstVisitOffer}
            <span className="mt-1.5 block text-xl font-medium uppercase tracking-[0.18em] text-maple sm:text-2xl md:text-3xl">
              {business.firstVisitOfferDetail}
            </span>
          </p>
          <p className="animate-fade-up-delay-3 mt-3 max-w-xl text-base text-muted-foreground md:text-lg">
            {christmas.heroSupport}
          </p>
          <div className="animate-fade-up-delay-4 mt-7 flex flex-col gap-3 sm:flex-row">
            <Button
              asChild
              size="lg"
              className="bg-cranberry px-8 text-base font-semibold text-cream transition hover:bg-maple md:text-lg"
            >
              <Link href="/quote">{business.estimateCta}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-maple/50 bg-cream text-ink transition hover:border-cranberry hover:bg-secondary"
            >
              <a href={business.phoneHref}>Call {business.phoneDisplay}</a>
            </Button>
          </div>
        </div>

        <div className="relative flex flex-col px-4 pb-12 lg:px-0 lg:pb-0 lg:pt-10 lg:pr-4 lg:pl-2">
          <div className="relative min-h-[22rem] flex-1 overflow-hidden sm:min-h-[26rem] lg:min-h-0">
            {heroImages.map((image, index) => {
              const isActive = index === active;
              return (
                <Image
                  key={image.src}
                  src={image.src}
                  alt={isActive ? image.alt : ""}
                  fill
                  priority={index === 0}
                  fetchPriority={index === 0 ? "high" : "auto"}
                  quality={85}
                  className={`object-cover object-center transition-opacity duration-500 ease-out ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                  sizes="(max-width: 1024px) 100vw, 32rem"
                />
              );
            })}
          </div>

          <div
            className="mt-4 flex items-center justify-center gap-2 lg:pb-8"
            aria-hidden
          >
            {heroImages.map((image, index) => (
              <span
                key={image.src}
                className={`h-1 rounded-full transition-all duration-300 ${
                  index === active ? "w-8 bg-cranberry" : "w-3 bg-maple/35"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
