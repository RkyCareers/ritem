'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Shield, ChevronRight } from 'lucide-react';
import { PortableText } from '@portabletext/react';
import { usePrivacyPolicy } from '@/hooks/useContent';

interface PolicySection {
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

function TOC({ sections, active }: { sections: PolicySection[]; active: string }) {
  return (
    <nav className="sticky top-24">
      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4">
        On This Page
      </p>
      <ul className="space-y-1">
        {sections.map((s) => (
          <li key={s.sectionId}>
            <a
              href={`#${s.sectionId}`}
              className={`flex items-center gap-2 text-sm py-1.5 px-3 rounded-lg transition-colors ${
                active === s.sectionId
                  ? 'bg-brand-50 text-brand-600 font-medium'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
              }`}
            >
              {active === s.sectionId && <ChevronRight className="w-3 h-3 shrink-0" />}
              {active !== s.sectionId && <span className="w-3" />}
              {s.title}
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-8 p-4 bg-brand-50 rounded-xl border border-brand-100">
        <div className="flex items-center gap-2 mb-2">
          <Shield className="w-4 h-4 text-brand-600" />
          <span className="text-xs font-semibold text-brand-700">GDPR Compliant</span>
        </div>
        <p className="text-xs text-brand-600 leading-relaxed">
          This policy meets the requirements of the UK GDPR and the Data Protection Act 2018.
        </p>
      </div>

      <div className="mt-4 p-4 bg-gray-50 rounded-xl border border-gray-100 text-xs text-gray-500 space-y-1">
        <p><span className="font-medium text-gray-700">Company No.</span> 09847231</p>
        <p><span className="font-medium text-gray-700">ICO Registration</span> ZA912834</p>
        <p><span className="font-medium text-gray-700">Registered in</span> England & Wales</p>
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

export default function Privacy() {
  const [activeSection] = useState('');
  const { data, isLoading } = usePrivacyPolicy();

  const sections: PolicySection[] = data?.sections ?? [];
  const lastUpdated = data?.lastUpdated ? formatDate(data.lastUpdated) : '1 April 2025';
  const effectiveDate = data?.effectiveDate ? formatDate(data.effectiveDate) : '1 April 2025';

  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-brand-50 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold text-brand-600 uppercase tracking-widest mb-3">Legal</p>
          <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-3">Privacy Policy</h1>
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
              <TOC sections={sections} active={activeSection} />
            </aside>

            <article className="max-w-none">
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

      {/* Support CTA */}
      <section className="py-12 bg-gray-50 border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-700 font-semibold mb-2">Still have questions?</p>
          <p className="text-gray-500 text-sm mb-6">
            Our team is happy to explain how we handle your data or assist with a data request.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium px-6 py-3 rounded-full transition-colors"
          >
            Contact our team <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

    </div>
  );
}
