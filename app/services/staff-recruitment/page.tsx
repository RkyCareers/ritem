"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import PageIntro from "@/components/PageIntro";
import StatsBar from "@/components/StatsBar";
import {
  ArrowRight,
  Shield,
  Users,
  Briefcase,
  Clock,
  BarChart2,
  CheckCircle,
} from "lucide-react";
import { useStaffRecruitment } from "@/hooks/useContent";
import { urlFor } from "@/lib/sanity";

interface SanityImage {
  _type: "image";
  asset: { _ref: string; _type: "reference" };
  alt?: string;
}

const heroStats = [
  { value: "3,200+", label: "Candidates Placed" },
  { value: "850+", label: "Employer Partners" },
  { value: "94%", label: "Retention Rate" },
  { value: "21 Days", label: "Time to Hire" },
];

const services = [
  {
    icon: <BarChart2 className="w-6 h-6 text-brand-600" />,
    title: "Executive Search",
    desc: "Dedicated headhunting for senior leadership and C-suite roles. We use deep networking to find transformational talent tailored for your board.",
  },
  {
    icon: <Briefcase className="w-6 h-6 text-brand-600" />,
    title: "Permanent Placement",
    desc: "Comprehensive end-to-end recruitment for mid-to-senior permanent roles across all functional areas including Finance, Operations, and HR.",
  },
  {
    icon: <Clock className="w-6 h-6 text-brand-600" />,
    title: "Contract & Interim",
    desc: "Agile talent solutions for project-based needs, maternity cover, or sudden skill gaps. We manage a specialist network of high-calibre contractors.",
  },
  {
    icon: <Users className="w-6 h-6 text-brand-600" />,
    title: "Volume Hiring",
    desc: "Scalable recruitment models for rapid office, store, or call centre openings. We act as an extension of your internal talent acquisition team.",
  },
];

const processSteps = [
  {
    title: "Detailed consultation",
    desc: "Detailed consultation to understand your culture and role requirements.",
  },
  {
    title: "Multi-channel sourcing",
    desc: "Multi-channel sourcing across databases and professional networks.",
  },
  {
    title: "Rigorous assessment",
    desc: "Rigorous competency-based interviewing and skill verification.",
  },
  {
    title: "Shortlist presentation",
    desc: "Presenting only the top 3-5 candidates with detailed profiles.",
  },
  {
    title: "Interview coordination",
    desc: "Managing your interview schedule and gathering feedback.",
  },
  {
    title: "Offer management",
    desc: "Offer management, referencing, and successful onboarding.",
  },
];

const complianceItems = [
  {
    icon: <Shield className="w-5 h-5 text-brand-600" />,
    title: "IR35 & Right-to-Work Mastery",
    desc: "Expert guidance on off-payroll working rules and comprehensive eligibility checks for all candidates.",
  },
  {
    icon: <Users className="w-5 h-5 text-brand-600" />,
    title: "Diversity, Equity & Inclusion",
    desc: "Unbiased screening methodologies and inclusive job descriptions to ensure a diverse talent pool.",
  },
  {
    icon: <CheckCircle className="w-5 h-5 text-brand-600" />,
    title: "ISO Certified Standards",
    desc: "Adhering to strict international quality management standards in our recruitment processes.",
  },
];

export default function StaffRecruitment() {
  const { data: staffData, isLoading } = useStaffRecruitment();

  const getSafeImageUrl = (image: SanityImage) =>
    image?.asset?._ref ? urlFor(image).url() : "/images/staff-recruitment.jpg";
  const imageAlt = staffData?.image?.alt || "Staff recruitment";

  if (isLoading) {
    return (
      <div className="min-h-screen animate-pulse">
        <div className="h-72 bg-white" />
        <div className="h-16 bg-gray-900" />
        <div className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-56 bg-gray-200 rounded-xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <Image
          src={
            staffData?.image
              ? getSafeImageUrl(staffData.image)
              : "/images/staff-recruitment.jpg"
          }
          alt={imageAlt}
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 h-full flex flex-col justify-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
            <p className="text-xs font-semibold text-brand-200 uppercase tracking-widest mb-3">
              Strategic Talent Acquisition
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 max-w-2xl">
              {staffData?.pageTitle ? (
                <>
                  {staffData.pageTitle}{" "}
                  <span className="text-brand-200">
                    {staffData.pageSubtitle}
                  </span>
                </>
              ) : (
                <>
                  Find the right people.{" "}
                  <span className="text-brand-200">Build the right team.</span>
                </>
              )}
            </h1>
            <p className="text-lg text-gray-200 leading-relaxed mb-6 max-w-xl">
              {staffData?.pageDescription ||
                "End-to-end recruitment solutions connecting exceptional talent with forward-thinking organisations — from executive search to volume hiring across all sectors and levels in the UK."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                asChild
                size="lg"
                className="bg-brand-600 hover:bg-brand-700 text-white rounded-md px-6"
              >
                <Link href="/book-consultation">Start Hiring Today</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white/10 rounded-md px-6"
              >
                <Link href="/contact">Submit a Vacancy</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <StatsBar stats={heroStats} />

      <PageIntro
        badge="Staff Recruitment"
        heading={
          <>
            Connecting Top Talent With{" "}
            <span className="text-brand-600">
              Forward-Thinking Organisations
            </span>
          </>
        }
        description={
          staffData?.pageDescription ||
          "End-to-end recruitment solutions connecting exceptional talent with forward-thinking organisations — from executive search to volume hiring across all sectors and levels in the UK."
        }
        image="/images/staff-2.webp"
        imageAlt={imageAlt}
        ctaText="Start Hiring"
        ctaHref="/book-consultation"
      />

      {/* Recruitment Services */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Recruitment services tailored to your organisation
              </h2>
              <p className="text-gray-500 max-w-2xl">
                Whether you need to fill a single specialist role or scale a
                team rapidly, we provide the full recruitment service — from
                initial brief to onboarding support.
              </p>
            </div>
            <Link
              href="/services"
              className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline whitespace-nowrap"
            >
              View all services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
              >
                <div className="mb-4">{s.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {s.desc}
                </p>
                <Link
                  href="/book-consultation"
                  className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline"
                >
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recruitment Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Our recruitment process
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-6">
            {processSteps.map((s, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-10 h-10 rounded-full bg-brand-600 text-white font-bold text-sm flex items-center justify-center mb-4 shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-sm">
                  {s.title}
                </h3>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UK Compliance */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Focusing on UK compliance and diversity hiring
              </h2>
              <p className="text-gray-500 mb-8">
                Every placement we make meets the highest standards of legal
                compliance and ethical practice.
              </p>
              <div className="space-y-6">
                {complianceItems.map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-brand-50 flex items-center justify-center shrink-0 mt-0.5">
                      {item.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">
                        {item.title}
                      </p>
                      <p className="text-gray-500 text-sm leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-xl p-6 text-center border border-gray-100">
                  <p className="text-3xl font-bold text-brand-600 mb-1">100%</p>
                  <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">
                    Vetting Compliant
                  </p>
                </div>
                <div className="bg-gray-50 rounded-xl p-6 text-center border border-gray-100">
                  <p className="text-3xl font-bold text-brand-600 mb-1">72h</p>
                  <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">
                    Avg. Shortlist Time
                  </p>
                </div>
              </div>
              <div className="bg-brand-600 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="font-bold text-white mb-1">
                    Ready to find your next hire?
                  </p>
                  <p className="text-brand-100 text-sm">
                    Schedule a free consultation with our talent experts.
                  </p>
                </div>
                <Button
                  asChild
                  className="bg-white text-brand-600 hover:bg-gray-100 rounded-md px-5 shrink-0"
                >
                  <Link href="/book-consultation">Book Now</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-brand-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="relative">
            <div className="absolute inset-0 flex items-center justify-center opacity-5">
              <Shield className="w-64 h-64 text-brand-600" />
            </div>
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4 relative">
              Your search for exceptional talent ends here
            </h2>
            <p className="text-gray-500 mb-8 relative">
              Connect with our London-based consultants today to discuss your
              hiring requirements. We offer bespoke solutions for startups and
              global corporations alike.
            </p>
            <Button
              asChild
              size="lg"
              className="bg-brand-600 hover:bg-brand-700 text-white rounded-md px-8 relative"
            >
              <Link href="/book-consultation">Book a Consultation</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
