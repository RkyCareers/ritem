"use client";

import { use } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowLeft, Tag, User } from "lucide-react";
import { useArticle } from "@/hooks/useContent";
import { urlFor } from "@/lib/sanity";
import { PortableText } from "@portabletext/react";

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

const CATEGORY_LABELS: Record<string, string> = {
  "career-advice": "Career Advice",
  leadership: "Leadership",
  recruitment: "Recruitment",
  training: "Training & Development",
  "industry-news": "Industry News",
  "workplace-culture": "Workplace Culture",
};

const CATEGORY_IMAGES: Record<string, string> = {
  "career-advice": "/images/career-1.jpg",
  leadership: "/images/engagement.jpg",
  recruitment: "/images/staff-recruitment.jpg",
  training: "/images/engagement.jpg",
  "industry-news": "/images/career-1.jpg",
  "workplace-culture": "/images/staff-recruitment.jpg",
};

const portableTextComponents = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="text-gray-700 leading-relaxed mb-5">{children}</p>
    ),
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">
        {children}
      </h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="text-xl font-bold text-gray-900 mt-8 mb-3">{children}</h3>
    ),
    blockquote: ({ children }: { children?: React.ReactNode }) => (
      <blockquote className="border-l-4 border-brand-600 pl-5 py-1 my-6 text-gray-600 italic">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }: { children?: React.ReactNode }) => (
      <ul className="list-disc list-inside space-y-2 mb-5 text-gray-700">
        {children}
      </ul>
    ),
    number: ({ children }: { children?: React.ReactNode }) => (
      <ol className="list-decimal list-inside space-y-2 mb-5 text-gray-700">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }: { children?: React.ReactNode }) => (
      <strong className="font-semibold text-gray-900">{children}</strong>
    ),
    link: ({
      value,
      children,
    }: {
      value?: { href: string };
      children?: React.ReactNode;
    }) => (
      <a
        href={value?.href}
        target="_blank"
        rel="noopener noreferrer"
        className="text-brand-600 hover:underline"
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }: { value: { alt?: string } }) => (
      <div className="my-8 rounded-2xl overflow-hidden">
        <Image
          src={urlFor(value).width(900).url()}
          alt={value?.alt || "Article image"}
          width={900}
          height={506}
          className="w-full object-cover"
        />
      </div>
    ),
  },
};

export default function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const { data: article, isLoading, error } = useArticle(slug);

  if (isLoading) {
    return (
      <div className="min-h-screen animate-pulse">
        <div className="h-96 bg-gray-200" />
        <div className="max-w-3xl mx-auto px-4 py-12 space-y-4">
          <div className="h-8 bg-gray-200 rounded w-3/4" />
          <div className="h-4 bg-gray-200 rounded" />
          <div className="h-4 bg-gray-200 rounded w-5/6" />
        </div>
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 mb-4">Article not found.</p>
          <Link
            href="/insights"
            className="text-brand-600 hover:underline text-sm font-medium"
          >
            ← Back to Insights
          </Link>
        </div>
      </div>
    );
  }

  const coverUrl = article.coverImage?.asset?._ref
    ? urlFor(article.coverImage).width(1200).height(630).url()
    : CATEGORY_IMAGES[article.category] || "/images/career-1.jpg";
  const coverAlt = article.coverImage?.alt || article.title;

  return (
    <div className="min-h-screen bg-white">
      {/* Cover image */}
      <div className="relative h-72 lg:h-96 w-full bg-gray-100">
        <Image
          src={coverUrl}
          alt={coverAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute bottom-6 left-0 right-0">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <span className="text-xs font-medium bg-brand-600 text-white px-3 py-1 rounded-full">
              {CATEGORY_LABELS[article.category] || article.category}
            </span>
          </div>
        </div>
      </div>

      {/* Article */}
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back link */}
        <Link
          href="/insights"
          className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-brand-600 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Insights
        </Link>

        {/* Title */}
        <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 leading-tight mb-6">
          {article.title}
        </h1>

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8 pb-8 border-b border-gray-100">
          {article.author?.name && (
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4" />
              <span className="font-medium text-gray-700">
                {article.author.name}
              </span>
              {article.author.role && <span>· {article.author.role}</span>}
            </span>
          )}
          {article.publishedAt && (
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4" />
              {formatDate(article.publishedAt)}
            </span>
          )}
          {article.readTime && (
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              {article.readTime} min read
            </span>
          )}
        </div>

        {/* Body */}
        {article.body ? (
          <div className="prose-custom">
            <PortableText
              value={article.body}
              components={portableTextComponents}
            />
          </div>
        ) : (
          <p className="text-gray-500 italic">Article content coming soon.</p>
        )}

        {/* Tags */}
        {article.tags?.length > 0 && (
          <div className="mt-10 pt-8 border-t border-gray-100 flex flex-wrap gap-2">
            <Tag className="w-4 h-4 text-gray-400 mt-0.5" />
            {article.tags.map((tag: string) => (
              <span
                key={tag}
                className="text-xs bg-gray-100 text-gray-600 px-3 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </article>

      {/* CTA */}
      <section className="py-14 bg-brand-50 border-t border-brand-100">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-brand-600 uppercase tracking-widest mb-3">
            Work with Ritem
          </p>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">
            Ready to put this into practice?
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            Book a free consultation with one of our experts and turn insight
            into action.
          </p>
          <Link
            href="/book-consultation"
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
          >
            Book a Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
}
