"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, TrendingUp } from "lucide-react";
import PageIntro from "@/components/PageIntro";
import StatsBar from "@/components/StatsBar";
import { useCaseStudies } from "@/hooks/useContent";
import { urlFor } from "@/lib/sanity";

const SERVICES = [
  { label: "All", value: "" },
  { label: "Career Consultancy", value: "career-consultancy" },
  { label: "Corporate Training", value: "corporate-training" },
  { label: "Staff Recruitment", value: "staff-recruitment" },
];

const PLACEHOLDER_CASES = [
  {
    _id: "1",
    slug: "#",
    title: "Helping a Mid-Market Firm Build a Leadership Pipeline",
    client: "Confidential — Financial Services",
    industry: "Financial Services",
    service: "corporate-training",
    summary:
      "A 200-person financial services firm faced a leadership gap as senior managers approached retirement. Ritem designed and delivered a 6-month leadership accelerator programme.",
    results: [
      { metric: "Internal promotions", value: "8 in 12 months" },
      { metric: "Retention of high-potentials", value: "+34%" },
      { metric: "Participant satisfaction", value: "96%" },
    ],
    coverImage: null,
    publishedAt: "2025-02-01T00:00:00Z",
    featured: true,
  },
  {
    _id: "2",
    slug: "#",
    title: "Executive Search: Chief People Officer Placement",
    client: "Confidential — Technology Scale-up",
    industry: "Technology",
    service: "staff-recruitment",
    summary:
      "A Series B technology company needed a CPO to build the people function from scratch. Ritem delivered a shortlist of five exceptional candidates within two weeks.",
    results: [
      { metric: "Time to shortlist", value: "11 days" },
      { metric: "Interview-to-offer ratio", value: "1:1" },
      { metric: "Placement retained after 12m", value: "✓" },
    ],
    coverImage: null,
    publishedAt: "2025-01-15T00:00:00Z",
    featured: false,
  },
  {
    _id: "3",
    slug: "#",
    title: "Career Transition Programme for Redundant Employees",
    client: "Confidential — Retail Group",
    industry: "Retail",
    service: "career-consultancy",
    summary:
      "Following a restructure, a national retailer commissioned Ritem to support 40 displaced employees with career coaching, CV rewriting, and job-search strategy.",
    results: [
      { metric: "Employees re-employed within 90 days", value: "78%" },
      { metric: "Average salary in new role", value: "+12%" },
      { metric: "Participant NPS", value: "72" },
    ],
    coverImage: null,
    publishedAt: "2024-11-20T00:00:00Z",
    featured: false,
  },
  {
    _id: "4",
    slug: "#",
    title: "Graduate Talent Programme for a Law Firm",
    client: "Confidential — Legal Services",
    industry: "Legal & Professional Services",
    service: "staff-recruitment",
    summary:
      "A Top-50 law firm needed to scale its graduate intake. Ritem managed the entire recruitment cycle, from attraction strategy through to offer management.",
    results: [
      { metric: "Graduate offers made", value: "18" },
      { metric: "Offer acceptance rate", value: "94%" },
      { metric: "Cost per hire vs agency benchmark", value: "-22%" },
    ],
    coverImage: null,
    publishedAt: "2024-10-05T00:00:00Z",
    featured: false,
  },
];

const SERVICE_IMAGES: Record<string, string> = {
  "career-consultancy": "/images/career-1.jpg",
  "corporate-training": "/images/engagement.jpg",
  "staff-recruitment": "/images/staff-recruitment.jpg",
};

function getCoverUrl(img: unknown) {
  if (img && typeof img === "object" && (img as { asset?: unknown }).asset) {
    return urlFor(img).width(800).height(450).url();
  }
  return null;
}

function getCoverAlt(caseStudy: {
  coverImage?: { alt?: string } | null;
  title: string;
}) {
  return caseStudy.coverImage?.alt || caseStudy.title;
}

export default function CaseStudies() {
  const [activeService, setActiveService] = useState("");
  const { data: caseStudies, isLoading } = useCaseStudies();

  const source = (
    caseStudies?.length ? caseStudies : PLACEHOLDER_CASES
  ) as typeof PLACEHOLDER_CASES;

  const filtered = activeService
    ? source.filter((c) => c.service === activeService)
    : source;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <Image
          src="/images/performance.webp"
          alt="Case studies"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 h-full flex flex-col justify-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
            <p className="text-xs font-semibold text-brand-200 uppercase tracking-widest mb-3">
              Case Studies
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
              Real Results for{" "}
              <span className="text-brand-200">Real Clients</span>
            </h1>
            <p className="text-lg text-gray-200 max-w-2xl">
              A selection of engagements where our consultants delivered
              measurable outcomes for organisations and individuals across the
              UK.
            </p>
          </div>
        </div>
      </section>

      <StatsBar
        stats={[
          { value: "50+", label: "Case Studies" },
          { value: "6x", label: "Avg. Client ROI" },
          { value: "96%", label: "Client Retention" },
          { value: "15+", label: "Industries Served" },
        ]}
      />

      <PageIntro
        badge="Proven Track Record"
        heading={
          <>
            Measurable Outcomes That Speak for{" "}
            <span className="text-brand-600">Themselves</span>
          </>
        }
        description="Every engagement is backed by data. We partner with organisations and professionals across the UK to deliver consulting outcomes that are transparent, tracked, and transformative."
        image="/images/change.webp"
        imageAlt="Client success"
        ctaText="Work With Us"
        ctaHref="/book-consultation"
      />

      {/* Filter */}
      <section className="border-b border-gray-100 bg-white sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap gap-2">
          {SERVICES.map((s) => (
            <button
              key={s.value}
              onClick={() => setActiveService(s.value)}
              className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
                activeService === s.value
                  ? "bg-brand-600 text-white border-brand-600"
                  : "bg-white text-gray-600 border-gray-200 hover:border-brand-600 hover:text-brand-600"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </section>

      {/* Cases */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-56 bg-gray-200 rounded-2xl mb-4" />
                  <div className="h-5 bg-gray-200 rounded w-2/3 mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-full" />
                </div>
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500">
                No case studies found for this filter.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-10">
              {filtered.map((c) => (
                <Link
                  key={c._id}
                  href={`/case-studies/${c.slug}`}
                  className="group flex flex-col bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/9] bg-gray-100">
                    <Image
                      src={
                        getCoverUrl(c.coverImage) ||
                        SERVICE_IMAGES[c.service] ||
                        "/images/staff-recruitment.jpg"
                      }
                      alt={getCoverAlt(c)}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                    <div className="absolute top-4 left-4 bg-white text-xs font-semibold text-gray-700 px-3 py-1 rounded-full shadow">
                      {SERVICES.find((s) => s.value === c.service)?.label ||
                        c.service}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs text-gray-400 mb-2 font-medium">
                      {c.industry} · {c.client}
                    </p>
                    <h2 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-brand-600 transition-colors leading-snug">
                      {c.title}
                    </h2>
                    <p className="text-gray-600 text-sm leading-relaxed mb-5 line-clamp-3 flex-1">
                      {c.summary}
                    </p>

                    {/* Results */}
                    <div className="grid grid-cols-3 gap-3 mb-5">
                      {c.results.slice(0, 3).map((r) => (
                        <div
                          key={r.metric}
                          className="bg-brand-50 rounded-xl p-3 text-center border border-brand-100"
                        >
                          <p className="text-sm font-bold text-brand-600">
                            {r.value}
                          </p>
                          <p className="text-xs text-gray-500 leading-tight mt-0.5">
                            {r.metric}
                          </p>
                        </div>
                      ))}
                    </div>

                    <span className="flex items-center gap-1 text-sm font-medium text-brand-600 group-hover:gap-2 transition-all">
                      Read full case study <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-14 bg-brand-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <TrendingUp className="w-8 h-8 text-white mx-auto mb-4" />
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Ready to become our next success story?
          </h2>
          <p className="text-brand-100 mb-8">
            Book a discovery call and let us understand what success looks like
            for you.
          </p>
          <Link
            href="/book-consultation"
            className="inline-flex items-center gap-2 bg-white text-brand-600 hover:bg-gray-100 font-semibold text-sm px-8 py-3 rounded-full transition-colors"
          >
            Book Your Consultation <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
