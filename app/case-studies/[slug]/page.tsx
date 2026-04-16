"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Calendar, Building2, Briefcase, Quote } from "lucide-react";
import { useCaseStudy } from "@/hooks/useContent";
import { urlFor } from "@/lib/sanity";

const SERVICE_LABELS: Record<string, string> = {
  "career-consultancy": "Career Consultancy",
  "corporate-training": "Corporate Training",
  "staff-recruitment": "Staff Recruitment",
};

const SERVICE_IMAGES: Record<string, string> = {
  "career-consultancy": "/images/career-1.jpg",
  "corporate-training": "/images/engagement.jpg",
  "staff-recruitment": "/images/staff-recruitment.jpg",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
  });
}

export default function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { data: caseStudy, isLoading, error } = useCaseStudy(slug);

  if (isLoading) {
    return (
      <div className="min-h-screen animate-pulse">
        <div className="h-80 bg-gray-200" />
        <div className="max-w-4xl mx-auto px-4 py-12 space-y-4">
          <div className="h-8 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-200 rounded" />
          <div className="h-4 bg-gray-200 rounded w-5/6" />
        </div>
      </div>
    );
  }

  if (error || !caseStudy) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Case study not found.</p>
          <Link
            href="/case-studies"
            className="text-brand-600 hover:underline text-sm font-medium"
          >
            ← Back to Case Studies
          </Link>
        </div>
      </div>
    );
  }

  const coverUrl = caseStudy.coverImage?.asset?._ref
    ? urlFor(caseStudy.coverImage).width(1200).height(630).url()
    : SERVICE_IMAGES[caseStudy.service] || "/images/staff-recruitment.jpg";
  const coverAlt = caseStudy.coverImage?.alt || caseStudy.title;

  return (
    <div className="min-h-screen bg-white">
      {/* Cover */}
      <div className="relative h-72 lg:h-96 w-full bg-gray-100">
        <Image
          src={coverUrl}
          alt={coverAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-6 left-0 right-0">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-semibold bg-brand-600 text-white px-3 py-1 rounded-full">
              {SERVICE_LABELS[caseStudy.service] || caseStudy.service}
            </span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link
          href="/case-studies"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Case Studies
        </Link>

        {/* Title + meta */}
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-5">
          {caseStudy.title}
        </h1>
        <div className="flex flex-wrap gap-5 text-sm text-gray-500 mb-10 pb-10 border-b border-gray-100">
          {caseStudy.client && (
            <span className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4" /> {caseStudy.client}
            </span>
          )}
          {caseStudy.industry && (
            <span className="flex items-center gap-1.5">
              <Briefcase className="w-4 h-4" /> {caseStudy.industry}
            </span>
          )}
          {caseStudy.publishedAt && (
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />{" "}
              {formatDate(caseStudy.publishedAt)}
            </span>
          )}
        </div>

        {/* Results strip */}
        {caseStudy.results?.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
            {caseStudy.results.map((r: { metric: string; value: string }) => (
              <div
                key={r.metric}
                className="bg-brand-50 rounded-xl p-4 text-center border border-brand-100"
              >
                <p className="text-lg font-bold text-brand-600 mb-0.5">
                  {r.value}
                </p>
                <p className="text-xs text-gray-500 leading-tight">
                  {r.metric}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Summary */}
        {caseStudy.summary && (
          <p className="text-lg text-gray-700 leading-relaxed mb-10 font-medium">
            {caseStudy.summary}
          </p>
        )}

        <div className="grid lg:grid-cols-2 gap-10 mb-12">
          {/* Challenge */}
          {caseStudy.challenge && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">
                The Challenge
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {caseStudy.challenge}
              </p>
            </div>
          )}
          {/* Solution */}
          {caseStudy.solution && (
            <div>
              <h2 className="text-xl font-bold text-gray-900 mb-3">
                Our Solution
              </h2>
              <p className="text-gray-600 leading-relaxed">
                {caseStudy.solution}
              </p>
            </div>
          )}
        </div>

        {/* Testimonial */}
        {caseStudy.testimonial && (
          <div className="bg-brand-50 rounded-2xl p-8 border border-brand-100 mb-12">
            <Quote className="w-8 h-8 text-brand-200 mb-4" />
            <p className="text-gray-800 text-lg leading-relaxed italic mb-4">
              "{caseStudy.testimonial}"
            </p>
            {caseStudy.testimonialAuthor && (
              <div>
                <p className="font-semibold text-gray-900 text-sm">
                  {caseStudy.testimonialAuthor}
                </p>
                {caseStudy.testimonialRole && (
                  <p className="text-gray-500 text-sm">
                    {caseStudy.testimonialRole}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* CTA */}
      <section className="py-14 bg-brand-600">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-3">
            Want results like these?
          </h2>
          <p className="text-brand-100 text-sm mb-6">
            Book a free consultation and let us design the right solution for
            your organisation.
          </p>
          <Link
            href="/book-consultation"
            className="inline-flex items-center gap-2 bg-white text-brand-600 hover:bg-gray-100 font-semibold text-sm px-6 py-3 rounded-full transition-colors"
          >
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
