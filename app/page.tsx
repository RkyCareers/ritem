"use client";

import Hero from "@/components/Hero";
import PageIntro from "@/components/PageIntro";
import StatsBar from "@/components/StatsBar";
import Testimonials from "@/components/Testimonials";
import CarouselSection from "@/components/CarouselSection";
import ROISection from "@/components/ROISection";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle,
  ArrowRight,
  Users,
  BookOpen,
  Briefcase,
  ChevronRight,
} from "lucide-react";
import { useArticles } from "@/hooks/useContent";
import { urlFor } from "@/lib/sanity";

// ─── Why Ritem Section ────────────────────────────────────────────────────────
function WhyRitemSection() {
  const pillars = [
    {
      icon: <CheckCircle className="w-6 h-6 text-brand-600" />,
      title: "Expert Insight",
      description:
        "Decades of combined experience in the UK recruitment and training sectors.",
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-brand-600" />,
      title: "Tailored Strategy",
      description:
        "No cookie-cutter solutions. We build strategies around your unique goals.",
    },
    {
      icon: <CheckCircle className="w-6 h-6 text-brand-600" />,
      title: "Long-term Value",
      description:
        "We focus on sustainable growth and building lasting professional relationships.",
    },
  ];

  return (
    <section className="py-12 2xl:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl 2xl:text-5xl font-bold text-gray-900 mb-4">
          Why Ritem Consulting?
        </h2>
        <p className="text-gray-600 max-w-2xl 2xl:max-w-3xl mx-auto mb-8 2xl:text-lg">
          Based in the heart of London, we bring a wealth of local knowledge and
          global expertise to every engagement. Whether you are an individual
          looking to pivot your career or a corporation seeking to upscale your
          workforce, our tailored approach ensures results that matter.
        </p>
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {pillars.map((p) => (
            <div
              key={p.title}
              className="bg-white rounded-xl p-8 shadow-sm text-left"
            >
              <div className="mb-4">{p.icon}</div>
              <h3 className="font-semibold text-gray-900 text-lg mb-2">
                {p.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {p.description}
              </p>
            </div>
          ))}
        </div>
        <Link
          href="/about"
          className="inline-flex items-center text-brand-600 font-medium hover:underline"
        >
          View more about us <ArrowRight className="w-4 h-4 ml-1" />
        </Link>
      </div>
    </section>
  );
}

// ─── Core Services Section ────────────────────────────────────────────────────
function CoreServicesSection() {
  const services = [
    {
      icon: <Briefcase className="w-5 h-5 text-white" />,
      label: "Career Consulting",
      image: "/images/career-1.jpg",
      description:
        "Navigate your career path with confidence. From CV optimisation to interview coaching, we help you land your dream role.",
      href: "/services/career-consultancy",
    },
    {
      icon: <Users className="w-5 h-5 text-white" />,
      label: "Corporate Training",
      image: "/images/engagement.jpg",
      description:
        "Empower your team with high-impact training programmes. We specialise in leadership, communication, and digital transformation.",
      href: "/services/corporate-trainings",
    },
    {
      icon: <BookOpen className="w-5 h-5 text-white" />,
      label: "Staff Recruitment",
      image: "/images/staff-recruitment.jpg",
      description:
        "Find the perfect fit for your culture and objectives. Our rigorous screening process ensures top-tier talent acquisition.",
      href: "/services/staff-recruitment",
    },
  ];

  return (
    <section className="py-12 2xl:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl lg:text-4xl 2xl:text-5xl font-bold text-gray-900 mb-3">
              Our Core Services
            </h2>
            <p className="text-gray-600 max-w-xl">
              Comprehensive solutions designed for professional excellence and
              organisational growth.
            </p>
          </div>
          <Link
            href="/services"
            className="hidden md:inline-flex items-center text-brand-600 font-medium hover:underline text-sm"
          >
            View All Services <ChevronRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s) => (
            <div key={s.label} className="group flex flex-col">
              {/* Image with label overlay */}
              <div className="relative rounded-xl overflow-hidden mb-5 aspect-[4/3]">
                <Image
                  src={s.image}
                  alt={s.label}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute bottom-3 left-3 flex items-center gap-2 bg-brand-600 text-white text-sm font-medium px-3 py-1.5 rounded-lg">
                  {s.icon}
                  {s.label}
                </div>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed mb-3 flex-1">
                {s.description}
              </p>
              <Link
                href={s.href}
                className="inline-flex items-center text-brand-600 text-sm font-medium hover:underline"
              >
                Learn more <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          ))}
        </div>

        <div className="md:hidden text-center mt-8">
          <Link
            href="/services"
            className="text-brand-600 font-medium hover:underline text-sm"
          >
            View All Services →
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── Latest Insights Strip ────────────────────────────────────────────────────
const CATEGORY_IMAGES: Record<string, string> = {
  "career-advice": "/images/career-1.jpg",
  leadership: "/images/engagement.jpg",
  recruitment: "/images/staff-recruitment.jpg",
  training: "/images/engagement.jpg",
  "industry-news": "/images/career-1.jpg",
  "workplace-culture": "/images/culture.jpeg",
};

const CATEGORY_LABELS: Record<string, string> = {
  "career-advice": "Career Advice",
  leadership: "Leadership",
  recruitment: "Recruitment",
  training: "Training & Development",
  "industry-news": "Industry News",
  "workplace-culture": "Workplace Trends",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function LatestInsightsSection() {
  const { data: articles, isLoading } = useArticles();
  const items = articles?.slice(0, 3) ?? [];

  return (
    <section className="py-12 2xl:py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl lg:text-4xl 2xl:text-5xl font-bold text-gray-900">
            Latest Insights
          </h2>
          <Link
            href="/insights"
            className="hidden md:inline-flex items-center text-brand-600 font-medium hover:underline text-sm"
          >
            Browse all articles <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="animate-pulse">
                <div className="rounded-xl bg-gray-200 aspect-video mb-4" />
                <div className="h-3 bg-gray-200 rounded w-1/3 mb-2" />
                <div className="h-5 bg-gray-200 rounded w-full mb-1" />
                <div className="h-5 bg-gray-200 rounded w-4/5" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {items.map(
              (a: {
                _id: string;
                title: string;
                slug: string;
                category: string;
                publishedAt: string;
                readTime?: number;
                coverImage?: unknown;
              }) => {
                const coverUrl =
                  a.coverImage &&
                  typeof a.coverImage === "object" &&
                  (a.coverImage as { asset?: unknown }).asset
                    ? urlFor(a.coverImage).width(600).height(340).url()
                    : (CATEGORY_IMAGES[a.category] ?? "/images/career-1.jpg");
                return (
                  <Link
                    key={a._id}
                    href={`/insights/${a.slug}`}
                    className="group block"
                  >
                    <div className="relative rounded-xl overflow-hidden mb-4 aspect-video">
                      <Image
                        src={coverUrl}
                        alt={a.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute top-3 left-3 bg-brand-600 text-white text-xs font-medium px-2.5 py-1 rounded">
                        {CATEGORY_LABELS[a.category] ?? a.category}
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mb-2">
                      {formatDate(a.publishedAt)}
                    </p>
                    <h3 className="font-semibold text-gray-900 text-sm leading-snug group-hover:text-brand-600 transition-colors">
                      {a.title}
                    </h3>
                    <span className="inline-block mt-2 text-brand-600 text-sm font-medium">
                      Read Article
                    </span>
                  </Link>
                );
              },
            )}
          </div>
        )}

        <div className="md:hidden text-center mt-8">
          <Link
            href="/insights"
            className="text-brand-600 font-medium hover:underline text-sm"
          >
            Browse all articles →
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── CTA Banner ───────────────────────────────────────────────────────────────
function CTABanner() {
  return (
    <section className="py-12 2xl:py-16 bg-brand-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl lg:text-4xl 2xl:text-5xl font-bold text-white mb-4">
          Ready to Take the Next Step in Your Professional Journey?
        </h2>
        <p className="text-brand-100 text-lg mb-6 max-w-2xl mx-auto">
          Join hundreds of successful professionals and firms who have
          transformed their results with Ritem Consulting.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            className="bg-white text-brand-600 hover:bg-gray-100"
          >
            <Link href="/book-consultation">Book Your Consultation</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white text-white hover:bg-brand-700"
          >
            <Link href="/contact" className="bg-brand-600">
              Contact Us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <StatsBar
        stats={[
          { value: "500+", label: "Organisations Trained" },
          { value: "12k+", label: "Career Paths Defined" },
          { value: "96%", label: "Client Retention" },
          { value: "8+", label: "Years of Excellence" },
        ]}
      />
      <PageIntro
        badge="About Ritem Consulting"
        heading={
          <>
            Empowering Careers &amp; Organisations Across the{" "}
            <span className="text-brand-600">United Kingdom</span>
          </>
        }
        description="Based in the heart of London, we bring a wealth of local knowledge and global expertise to every engagement. Whether you are an individual looking to pivot your career or a corporation seeking to upscale your workforce, our tailored approach ensures results that matter."
        image="/images/about_us.webp"
        imageAlt="Ritem Consulting team"
        ctaText="Read Our Story"
        ctaHref="/about"
      />
      <WhyRitemSection />
      <CoreServicesSection />
      <ROISection />
      <Testimonials />
      <LatestInsightsSection />
      <CTABanner />
      <CarouselSection />
    </div>
  );
}
