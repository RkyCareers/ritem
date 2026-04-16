"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronRight, Calendar, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useArticles } from "@/hooks/useContent";
import { urlFor } from "@/lib/sanity";

/* ── Constants ───────────────────────────────────────────────────────────── */

const ARTICLES_PER_PAGE = 6;

const CATEGORIES: Record<string, string> = {
  "career-advice": "Career Development",
  leadership: "Leadership",
  recruitment: "Recruitment & Hiring",
  training: "Corporate Training",
  "industry-news": "Industry News",
  "workplace-culture": "Workplace Trends",
};

const BROWSE_CATEGORIES = [
  { label: "Career Development", value: "career-advice" },
  { label: "Recruitment & Hiring", value: "recruitment" },
  { label: "Leadership", value: "leadership" },
  { label: "Corporate Training", value: "training" },
  { label: "Workplace Trends", value: "workplace-culture" },
  { label: "Diversity & Inclusion", value: "diversity" },
];

const CONTENT_TABS = ["All Content", "Articles"];

const PLACEHOLDER_ARTICLES = [
  {
    _id: "feat",
    slug: "#",
    title:
      "How to successfully navigate a career change in 2024 — a step-by-step strategic guide",
    excerpt:
      "Whether you are leaving a sector, pivoting to a new function, or moving from employment to entrepreneurship, this guide walks you through the process.",
    category: "career-advice",
    readTime: 9,
    publishedAt: "2024-03-15T00:00:00Z",
    coverImage: null,
    author: { name: "Sarah Jenkins", role: "Lead Consultant" },
  },
  {
    _id: "1",
    slug: "#",
    title: "Five leadership habits that separate good managers from great ones",
    excerpt:
      "The skills that got you promoted are not always the ones that make you an effective people leader. Here are the habits that matter most.",
    category: "leadership",
    readTime: 6,
    publishedAt: "2024-03-12T00:00:00Z",
    coverImage: null,
    author: { name: "David Chen", role: "Recruitment Specialist" },
  },
  {
    _id: "2",
    slug: "#",
    title: "What hiring managers are really looking for in a CV in 2024",
    excerpt:
      "Formats change. Expectations evolve. We spoke to 12 hiring managers across sectors to find out what actually makes a CV stand out on the pile.",
    category: "recruitment",
    readTime: 5,
    publishedAt: "2024-03-10T00:00:00Z",
    coverImage: null,
    author: { name: "James Wilson", role: "Recruitment Director" },
  },
  {
    _id: "3",
    slug: "#",
    title:
      "The rise of skills-based hiring — what it means for employers and candidates",
    excerpt:
      "Degree requirements are dropping. Skills portfolios are rising. We examine the shift and what both sides of the hiring table need to know now.",
    category: "workplace-culture",
    readTime: 7,
    publishedAt: "2024-03-08T00:00:00Z",
    coverImage: null,
    author: { name: "Elena Rodriguez", role: "Strategy Consultant" },
  },
  {
    _id: "4",
    slug: "#",
    title:
      "Building a learning culture — why ongoing development is your biggest retention tool",
    excerpt:
      "Organisations that invest in continuous development retain top talent for longer. Here is how to build a learning culture that sticks.",
    category: "training",
    readTime: 8,
    publishedAt: "2024-03-05T00:00:00Z",
    coverImage: null,
    author: { name: "Marcus Thorne", role: "Training Lead" },
  },
  {
    _id: "5",
    slug: "#",
    title: "UK Employment Law Changes You Need to Know in 2025",
    excerpt:
      "A plain-English summary of the legislative updates affecting hiring, contracts, and employment rights this year.",
    category: "industry-news",
    readTime: 6,
    publishedAt: "2024-01-14T00:00:00Z",
    coverImage: null,
    author: { name: "Dr. Alistair Vance", role: "Head of Training" },
  },
];

const CATEGORY_IMAGES: Record<string, string> = {
  "career-advice": "/images/career-1.jpg",
  leadership: "/images/engagement.jpg",
  recruitment: "/images/staff-recruitment.jpg",
  training: "/images/engagement.jpg",
  "industry-news": "/images/career-1.jpg",
  "workplace-culture": "/images/staff-recruitment.jpg",
};

/* ── Helpers ──────────────────────────────────────────────────────────────── */

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "2-digit",
    year: "numeric",
  });
}

function getCoverUrl(img: unknown) {
  if (img && typeof img === "object" && (img as { asset?: unknown }).asset) {
    return urlFor(img).width(800).height(480).url();
  }
  return null;
}

function getCoverAlt(article: {
  coverImage?: { alt?: string } | null;
  title: string;
}) {
  return article.coverImage?.alt || article.title;
}

function getInitials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function getPaginationItems(current: number, total: number) {
  const items: (number | "ellipsis")[] = [];
  if (total <= 7) {
    for (let i = 1; i <= total; i++) items.push(i);
  } else {
    items.push(1);
    if (current > 3) items.push("ellipsis");
    const start = Math.max(2, current - 1);
    const end = Math.min(total - 1, current + 1);
    for (let i = start; i <= end; i++) items.push(i);
    if (current < total - 2) items.push("ellipsis");
    items.push(total);
  }
  return items;
}

/* ── Page ─────────────────────────────────────────────────────────────────── */

export default function Insights() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All Content");
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const { data: articles, isLoading } = useArticles();

  const source = (
    articles?.length ? articles : PLACEHOLDER_ARTICLES
  ) as typeof PLACEHOLDER_ARTICLES;

  const featured = source[0];

  const filtered = useMemo(() => {
    let list = source.slice(1);
    if (activeCategory) {
      list = list.filter((a) => a.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.excerpt?.toLowerCase().includes(q),
      );
    }
    return list;
  }, [source, activeCategory, search]);

  const totalPages = Math.ceil(filtered.length / ARTICLES_PER_PAGE);
  const paginated = filtered.slice(
    (page - 1) * ARTICLES_PER_PAGE,
    page * ARTICLES_PER_PAGE,
  );

  const handleCategoryClick = (value: string) => {
    setActiveCategory(activeCategory === value ? null : value);
    setPage(1);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-gray-50 pt-16 pb-10 2xl:pt-20 2xl:pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-sm font-medium text-brand-600 bg-brand-50 px-4 py-1.5 rounded-full mb-6">
            Knowledge Hub
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl 2xl:text-6xl font-bold text-gray-900 mb-4 leading-tight">
            Knowledge to grow your career
            <br className="hidden sm:block" />
            and your organisation
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl 2xl:max-w-3xl mx-auto mb-8">
            Practical articles and expert guides from the Ritem Consulting team
            — covering recruitment, career development, leadership, and
            workplace trends.
          </p>

          {/* Search bar */}
          <form
            onSubmit={handleSearch}
            className="max-w-xl mx-auto flex items-center gap-2 bg-white border border-gray-200 rounded-full px-4 py-2 shadow-sm"
          >
            <Search className="w-5 h-5 text-gray-400 shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles and guides..."
              className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none"
            />
            <Button
              type="submit"
              size="sm"
              className="bg-brand-600 hover:bg-brand-700 text-white rounded-full px-5"
            >
              Search
            </Button>
          </form>
        </div>
      </section>

      {/* ── Content tabs ─────────────────────────────────────────────────── */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between overflow-x-auto">
          <div className="flex gap-6">
            {CONTENT_TABS.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`py-3 text-sm font-medium border-b-2 whitespace-nowrap transition-colors ${
                  activeTab === tab
                    ? "border-brand-600 text-brand-600"
                    : "border-transparent text-gray-500 hover:text-gray-700"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <span className="hidden md:flex items-center gap-1 text-sm text-gray-500 shrink-0 ml-4">
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
              />
            </svg>
            Sort by: Latest First
          </span>
        </div>
      </div>

      {/* ── Featured article + Browse by category ────────────────────────── */}
      <section className="py-12 2xl:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_340px] gap-12 2xl:gap-16">
            {/* Featured article */}
            <div>
              <div className="flex items-center gap-4 mb-8">
                <h2 className="text-2xl 2xl:text-3xl font-bold text-gray-900 shrink-0">
                  Featured article
                </h2>
                <div className="hidden sm:block h-px bg-gray-200 flex-1" />
              </div>

              {featured && <FeaturedCard article={featured} />}
            </div>

            {/* Browse by category */}
            <div>
              <h2 className="text-2xl 2xl:text-3xl font-bold text-gray-900 mb-8">
                Browse by category
              </h2>
              <div className="divide-y divide-gray-100">
                {BROWSE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.value}
                    onClick={() => handleCategoryClick(cat.value)}
                    className={`flex items-center justify-between w-full py-3.5 text-left text-sm transition-colors ${
                      activeCategory === cat.value
                        ? "text-brand-600 font-semibold"
                        : "text-gray-700 hover:text-brand-600"
                    }`}
                  >
                    {cat.label}
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </button>
                ))}
              </div>

              {/* CTA card */}
              <div className="mt-6 bg-gray-50 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 mb-2">
                  Consultancy Services
                </h3>
                <p className="text-sm text-gray-500 mb-4">
                  Need professional guidance on your next career move or
                  corporate talent strategy?
                </p>
                <Button
                  asChild
                  className="w-full bg-brand-600 hover:bg-brand-700 text-white"
                >
                  <Link href="/book-consultation">
                    Book a Free Consultation
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Latest blog articles grid ────────────────────────────────────── */}
      <section className="py-12 2xl:py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl 2xl:text-3xl font-bold text-gray-900">
              Latest blog articles
            </h2>
            {activeCategory && (
              <button
                onClick={() => {
                  setActiveCategory(null);
                  setPage(1);
                }}
                className="text-sm text-brand-600 font-medium hover:underline"
              >
                Clear filter
              </button>
            )}
          </div>

          {isLoading ? (
            <div className="grid md:grid-cols-2 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="animate-pulse">
                  <div className="h-56 bg-gray-200 rounded-xl mb-4" />
                  <div className="h-4 bg-gray-200 rounded w-1/4 mb-3" />
                  <div className="h-6 bg-gray-200 rounded mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-5/6" />
                </div>
              ))}
            </div>
          ) : paginated.length === 0 ? (
            <div className="text-center py-16 text-gray-500">
              No articles found. Try adjusting your search or category filter.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-x-8 gap-y-12">
              {paginated.map((article) => (
                <ArticleCard key={article._id} article={article} />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <nav className="flex items-center justify-center gap-1 mt-14">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-3 py-2 text-sm text-gray-500 hover:text-brand-600 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              {getPaginationItems(page, totalPages).map((item, idx) =>
                item === "ellipsis" ? (
                  <span
                    key={`e-${idx}`}
                    className="w-8 h-8 flex items-center justify-center text-sm text-gray-400"
                  >
                    …
                  </span>
                ) : (
                  <button
                    key={item}
                    onClick={() => setPage(item)}
                    className={`w-8 h-8 rounded-full text-sm font-medium transition-colors ${
                      page === item
                        ? "bg-brand-600 text-white"
                        : "text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {item}
                  </button>
                ),
              )}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="px-3 py-2 text-sm text-gray-500 hover:text-brand-600 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </nav>
          )}
        </div>
      </section>
    </div>
  );
}

/* ── Featured article card ────────────────────────────────────────────────── */

function FeaturedCard({
  article,
}: {
  article: (typeof PLACEHOLDER_ARTICLES)[0];
}) {
  const imgSrc =
    getCoverUrl(article.coverImage) ||
    CATEGORY_IMAGES[article.category] ||
    "/images/career-1.jpg";
  const categoryLabel = CATEGORIES[article.category] || article.category;
  const articleHref = article.slug === "#" ? "#" : `/insights/${article.slug}`;

  return (
    <div className="grid sm:grid-cols-[280px_1fr] gap-6">
      {/* Image */}
      <Link
        href={articleHref}
        className="relative rounded-xl overflow-hidden aspect-[4/3] sm:aspect-auto sm:min-h-[260px] block group bg-gray-100"
      >
        <Image
          src={imgSrc}
          alt={getCoverAlt(article)}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, 280px"
        />
        <span className="absolute top-3 left-3 bg-brand-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {categoryLabel}
        </span>
      </Link>

      {/* Text */}
      <div className="flex flex-col">
        <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
          <Calendar className="w-3.5 h-3.5" />
          {formatDate(article.publishedAt)}
        </div>
        <Link href={articleHref}>
          <h3 className="text-xl lg:text-2xl font-bold text-gray-900 leading-snug mb-3 hover:text-brand-600 transition-colors">
            {article.title}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-3 mb-4 flex-1">
          {article.excerpt}
        </p>
        <div className="flex items-center justify-between mt-auto">
          {article.author?.name && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 text-xs font-bold flex items-center justify-center shrink-0">
                {getInitials(article.author.name)}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">
                  {article.author.name}
                </p>
                {article.author.role && (
                  <p className="text-xs text-gray-400">{article.author.role}</p>
                )}
              </div>
            </div>
          )}
          <Link
            href={articleHref}
            className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline"
          >
            Read Article <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ── Article card ─────────────────────────────────────────────────────────── */

function ArticleCard({
  article,
}: {
  article: (typeof PLACEHOLDER_ARTICLES)[0];
}) {
  const imgSrc =
    getCoverUrl(article.coverImage) ||
    CATEGORY_IMAGES[article.category] ||
    "/images/career-1.jpg";
  const categoryLabel = CATEGORIES[article.category] || article.category;
  const articleHref = article.slug === "#" ? "#" : `/insights/${article.slug}`;

  return (
    <article className="flex flex-col">
      {/* Image */}
      <Link
        href={articleHref}
        className="relative rounded-xl overflow-hidden aspect-video bg-gray-100 block mb-4 group"
      >
        <Image
          src={imgSrc}
          alt={getCoverAlt(article)}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <span className="absolute top-3 left-3 bg-brand-600 text-white text-xs font-semibold px-3 py-1 rounded-full">
          {categoryLabel}
        </span>
      </Link>

      {/* Date */}
      <div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
        <Calendar className="w-3.5 h-3.5" />
        {formatDate(article.publishedAt)}
      </div>

      {/* Title */}
      <Link href={articleHref}>
        <h3 className="text-lg font-bold text-gray-900 mb-2 leading-snug hover:text-brand-600 transition-colors">
          {article.title}
        </h3>
      </Link>

      {/* Excerpt */}
      <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4 flex-1">
        {article.excerpt}
      </p>

      {/* Author + Read Article */}
      <div className="flex items-center justify-between mt-auto">
        {article.author?.name && (
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-500 text-xs font-bold flex items-center justify-center shrink-0">
              {getInitials(article.author.name)}
            </div>
            <div>
              <p className="text-sm font-medium text-gray-900">
                {article.author.name}
              </p>
              {article.author.role && (
                <p className="text-xs text-gray-400">{article.author.role}</p>
              )}
            </div>
          </div>
        )}
        <Link
          href={articleHref}
          className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline"
        >
          Read Article <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
}
