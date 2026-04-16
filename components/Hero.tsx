"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { useHero } from "@/hooks/useContent";
import { urlFor } from "@/lib/sanity";

export interface HeroData {
  heroImage?: any;
  subtitle?: string;
  title?: string;
  description?: string;
  ctaText?: string;
}

export default function Hero() {
  const {
    data: hero,
    isLoading,
    error,
  } = useHero() as { data: HeroData; isLoading: boolean; error: any };

  // Resolve the background image: prefer Sanity CMS image, fall back to local
  const bgSrc = hero?.heroImage?.asset?._ref
    ? urlFor(hero.heroImage).width(1920).quality(80).url()
    : "/images/staff-recruitment.jpg";

  if (isLoading) {
    return (
      <section className="relative h-[70vh] min-h-[480px] bg-gray-900 animate-pulse" />
    );
  }

  if (error) {
    return (
      <section className="relative h-[70vh] min-h-[480px] bg-gray-900 flex items-end">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 text-center w-full">
          <p className="text-red-400">Error loading hero content</p>
        </div>
      </section>
    );
  }

  return (
    <section className="relative h-[70vh] min-h-[480px] overflow-hidden">
      {/* Background image */}
      <Image
        src={bgSrc}
        alt="Hero background"
        fill
        priority
        className="object-cover object-top"
        sizes="100vw"
      />

      {/* Dark overlay for text legibility */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content pinned to the bottom-left */}
      <div className="relative z-10 h-full flex flex-col justify-end">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
          <h1 className="text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold text-white leading-tight mb-4 max-w-2xl 2xl:max-w-3xl">
            {hero?.title || "Your Gateway to"}{" "}
            <span className="text-brand-200">
              {hero?.subtitle || "Talent Solutions"}
            </span>
          </h1>
          <p className="text-lg 2xl:text-xl text-gray-200 leading-relaxed mb-6 max-w-xl 2xl:max-w-2xl">
            {hero?.description ||
              "Ritem Consulting provides expert strategic advice, professional training, and recruitment services designed to help individuals and organisations thrive in the competitive UK market."}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <Button
              asChild
              size="lg"
              className="bg-brand-600 hover:bg-brand-700 text-white"
            >
              <Link href="/book-consultation">
                {hero?.ctaText || "Book Consultation"}
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-transparent border-white text-white hover:bg-white/10"
            >
              <Link href="/services">Our Services</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
