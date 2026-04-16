'use client';

import Link from 'next/link';
import { ChevronRight, Download } from 'lucide-react';
import { PortableText } from '@portabletext/react';
import { useTermsOfService } from '@/hooks/useContent';

interface TermsSection {
  sectionId: string;
  title: string;
  body: any[];
}

const portableTextComponents = {
  block: {
    normal: ({ children }: any) => (
      <p className="text-gray-600 leading-relaxed mb-4">{children}</p>
    ),
    h3: ({ children }: any) => (
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{children}</h3>
    ),
  },
  list: {
    bullet: ({ children }: any) => (
      <ul className="list-disc list-inside space-y-2 text-gray-600 text-sm pl-2 mb-4">{children}</ul>
    ),
    number: ({ children }: any) => (
      <ol className="list-decimal list-inside space-y-2 text-gray-600 text-sm pl-2 mb-4">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }: any) => <li>{children}</li>,
    number: ({ children }: any) => <li>{children}</li>,
  },
  marks: {
    strong: ({ children }: any) => <strong className="font-semibold text-gray-900">{children}</strong>,
    em: ({ children }: any) => <em>{children}</em>,
    link: ({ value, children }: any) => (
      <a
        href={value?.href}
        target={value?.blank ? '_blank' : undefined}
        rel={value?.blank ? 'noopener noreferrer' : undefined}
        className="text-brand-600 hover:underline font-medium"
      >
        {children}
      </a>
    ),
  },
};

function TOC({ sections }: { sections: TermsSection[] }) {
  return (
    <nav className="sticky top-24">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
        On This Page
      </p>
      <ul className="space-y-1 mb-8">
        {sections.map((s) => (
          <li key={s.sectionId}>
            <a
              href={`#${s.sectionId}`}
              className="flex items-center gap-2 text-sm py-1.5 px-3 rounded-lg text-gray-600 hover:text-gray-900 hover:bg-gray-50 transition-colors"
            >
              <span className="w-3" />
              {s.title}
            </a>
          </li>
        ))}
      </ul>

      <button
        onClick={() => window.print()}
        className="w-full flex items-center justify-center gap-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-xl py-2.5 hover:bg-gray-50 transition-colors"
      >
        <Download className="w-4 h-4" />
        Download PDF
      </button>

      <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-100 text-xs text-gray-500 space-y-1">
        <p><span className="font-medium text-gray-700">Company No.</span> 09847231</p>
        <p><span className="font-medium text-gray-700">Registered in</span> England & Wales</p>
        <p><span className="font-medium text-gray-700">Governing Law</span> English Law</p>
      </div>
    </nav>
  );
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function Terms() {
  const { data, isLoading } = useTermsOfService();

  const sections: TermsSection[] = data?.sections ?? [];
  const lastUpdated = data?.lastUpdated ? formatDate(data.lastUpdated) : '1 April 2025';
  const effectiveDate = data?.effectiveDate ? formatDate(data.effectiveDate) : '1 April 2025';

  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-brand-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-brand-600 uppercase tracking-widest mb-3">Legal</p>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-3">Terms of Service</h1>
          <p className="text-gray-500 text-sm">
            Last updated: <span className="font-medium text-gray-700">{lastUpdated}</span>
            &ensp;·&ensp;Effective: <span className="font-medium text-gray-700">{effectiveDate}</span>
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-16">

            <aside className="hidden lg:block">
              <TOC sections={sections} />
            </aside>

            <article>
              {/* Preamble */}
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-800 leading-relaxed mb-12">
                <strong>Important:</strong> Please read these Terms of Service carefully before using
                the Ritem Consulting website or engaging any of our services. By accessing our website
                or entering into a service agreement with us, you agree to be bound by these terms.
              </div>

              {isLoading && (
                <div className="space-y-8 animate-pulse">
                  {[1, 2, 3].map((i) => (
                    <div key={i}>
                      <div className="h-6 bg-gray-200 rounded w-1/3 mb-4" />
                      <div className="space-y-2">
                        <div className="h-4 bg-gray-100 rounded w-full" />
                        <div className="h-4 bg-gray-100 rounded w-5/6" />
                        <div className="h-4 bg-gray-100 rounded w-4/6" />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {!isLoading && sections.length > 0 && (
                <div className="space-y-12">
                  {sections.map((section, i) => (
                    <div key={section.sectionId}>
                      <section id={section.sectionId}>
                        <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
                        <PortableText value={section.body} components={portableTextComponents} />
                      </section>
                      {i < sections.length - 1 && <hr className="border-gray-100 mt-12" />}
                    </div>
                  ))}
                </div>
              )}
            </article>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-14 bg-brand-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-3">
            Questions about our terms?
          </h2>
          <p className="text-brand-100 mb-8 text-sm">
            Our team is happy to walk you through any aspect of our service agreements before
            you commit to working with us.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-brand-600 hover:bg-gray-100 font-semibold text-sm px-8 py-3 rounded-full transition-colors"
          >
            Get in Touch <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
