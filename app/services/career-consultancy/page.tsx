"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import PageIntro from "@/components/PageIntro";
import StatsBar from "@/components/StatsBar";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  CheckCircle,
  FileText,
  Users,
  Star,
  ArrowRight,
  Search,
  ClipboardList,
  Target,
  Rocket,
} from "lucide-react";
import {
  useCareerConsultancy,
  useFaqs,
  useCaseStudies,
} from "@/hooks/useContent";
import { urlFor } from "@/lib/sanity";

interface SanityImage {
  _type: "image";
  asset: { _ref: string; _type: "reference" };
  alt?: string;
}

const heroStats = [
  { value: "84%", label: "Success Rate" },
  { value: "22%", label: "Average Pay Rise" },
  { value: "1.2k+", label: "Placements" },
  { value: "4.8/5", label: "Client Rating" },
];

const packages = [
  {
    icon: <FileText className="w-6 h-6 text-brand-600" />,
    name: "CV & LinkedIn Strategy",
    price: "£149",
    period: "session",
    features: [
      "Bespoke ATS-Optimised CV",
      "LinkedIn Profile Transformation",
      "Targeted Cover Letter Template",
      "24-hour turnaround option",
    ],
  },
  {
    icon: <Users className="w-6 h-6 text-brand-600" />,
    name: "Interview Mastery",
    price: "£199",
    period: "session",
    features: [
      "90-min Mock Interview Session",
      "S.T.A.R Technique Coaching",
      "Body Language & Vocal Analysis",
      "Common Pitfalls Workshop",
    ],
  },
  {
    icon: <Star className="w-6 h-6 text-brand-600" />,
    name: "Executive Mentorship",
    price: "£599",
    period: "session",
    features: [
      "3-month Roadmap Development",
      "Bi-weekly Strategy Calls",
      "Personal Branding Audit",
      "Network Leverage Training",
    ],
  },
];

const processSteps = [
  {
    icon: <Search className="w-6 h-6 text-brand-600" />,
    title: "Discovery",
    desc: "Initial 15-min call to understand your goals and current challenges.",
  },
  {
    icon: <ClipboardList className="w-6 h-6 text-brand-600" />,
    title: "Assessment",
    desc: "In-depth review of your current materials and career history.",
  },
  {
    icon: <Target className="w-6 h-6 text-brand-600" />,
    title: "Strategy",
    desc: "Collaborative creation of your new career roadmap and materials.",
  },
  {
    icon: <Rocket className="w-6 h-6 text-brand-600" />,
    title: "Execution",
    desc: "Interview prep, application support, and ongoing career guidance.",
  },
];

const staticTestimonials = [
  {
    quote:
      '"The CV rewrite changed everything. I went from zero callbacks to three interviews in a single week. Ritem\'s approach is tactical and highly effective."',
    name: "Sarah Jenkins",
    role: "Head of Marketing",
  },
  {
    quote:
      '"I was struggling to explain my transition from academia to tech. The career coaching sessions gave me the narrative I needed to land my current role."',
    name: "David O'Reilly",
    role: "Software Engineer",
  },
  {
    quote:
      '"The executive mentorship package was an investment in my future. It helped me negotiate a 30% salary increase and secure a board seat."',
    name: "Elena Petrov",
    role: "Operations Director",
  },
];

const staticFaqs = [
  {
    q: "How long does the CV rewrite take?",
    a: "Our standard turnaround time is 3-5 business days. We also offer an express 24-hour service for urgent applications at an additional fee.",
  },
  {
    q: "Do you guarantee job placements?",
    a: "While we cannot guarantee specific job offers, our track record speaks for itself — 84% of our clients secure a new role within 90 days of completing a programme with us.",
  },
  {
    q: "Can I mix and match different services?",
    a: "Absolutely. Many clients combine our CV & LinkedIn strategy with interview coaching for maximum impact. We can build a bespoke package around your specific needs.",
  },
  {
    q: "Is the consultation really free?",
    a: "Yes, completely. Our 30-minute discovery call is complementary with no obligation. It helps us understand your goals and recommend the right approach for your situation.",
  },
];

export default function CareerConsultancy() {
  const { data: careerData, isLoading } = useCareerConsultancy();
  const { data: faqData } = useFaqs("career");
  const { data: caseStudiesData } = useCaseStudies();

  const getSafeImageUrl = (image: SanityImage) =>
    image?.asset?._ref ? urlFor(image).url() : "/images/career-1.jpg";
  const imageAlt = careerData?.image?.alt || "Career consultancy";

  const faqs = (
    faqData as Array<{ question: string; answer: string }> | undefined
  )?.length
    ? (faqData as Array<{ question: string; answer: string }>).map((f) => ({
        q: f.question,
        a: f.answer,
      }))
    : staticFaqs;

  type CaseStudy = {
    testimonial?: string;
    testimonialAuthor?: string;
    testimonialRole?: string;
    service?: string;
  };
  const careerCaseStudies =
    (caseStudiesData as CaseStudy[] | undefined)?.filter(
      (cs) => cs.service === "career-consultancy" && cs.testimonial,
    ) ?? [];
  const testimonials =
    careerCaseStudies.length >= 3
      ? careerCaseStudies.slice(0, 3).map((cs) => ({
          quote: `"${cs.testimonial}"`,
          name: cs.testimonialAuthor ?? "Client",
          role: cs.testimonialRole ?? "",
        }))
      : staticTestimonials;

  if (isLoading) {
    return (
      <div className="min-h-screen animate-pulse">
        <div className="h-72 bg-brand-50" />
        <div className="h-16 bg-gray-900" />
        <div className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-80 bg-gray-200 rounded-xl" />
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
            careerData?.image
              ? getSafeImageUrl(careerData.image)
              : "/images/career-1.jpg"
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
              Career Consultancy Services
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 max-w-2xl">
              {careerData?.pageTitle ? (
                <>
                  {careerData.pageTitle}{" "}
                  <span className="text-brand-200">
                    {careerData.pageSubtitle}
                  </span>
                </>
              ) : (
                <>
                  Navigate Your Career Path{" "}
                  <span className="text-brand-200">With Confidence</span>
                </>
              )}
            </h1>
            <p className="text-lg text-gray-200 leading-relaxed mb-6 max-w-xl">
              {careerData?.pageDescription ||
                "Unlock your professional potential with bespoke career coaching, CV optimisation, and interview mastery strategies tailored for the modern UK job market."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                asChild
                size="lg"
                className="bg-brand-600 hover:bg-brand-700 text-white rounded-md px-6"
              >
                <Link href="/book-consultation">Book Free Consultation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white/10 rounded-md px-6"
              >
                <Link href="/services">View All Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <StatsBar stats={heroStats} />

      <PageIntro
        badge="Career Consultancy"
        heading={
          <>
            Expert Guidance for Every Stage of Your{" "}
            <span className="text-brand-600">Career Journey</span>
          </>
        }
        description={
          careerData?.pageDescription ||
          "Unlock your professional potential with bespoke career coaching, CV optimisation, and interview mastery strategies tailored for the modern UK job market."
        }
        image="/images/career-3.jpg"
        imageAlt={imageAlt}
        ctaText="Get Started"
        ctaHref="/book-consultation"
      />

      {/* Packages */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Specialized Career Packages
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              We offer tiered consulting services designed to meet you where you
              are in your professional journey.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg) => (
              <div
                key={pkg.name}
                className="bg-white rounded-xl border border-gray-200 p-8 flex flex-col"
              >
                <div className="mb-4">{pkg.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {pkg.name}
                </h3>
                <p className="text-gray-500 text-sm mb-5 leading-relaxed">
                  {pkg.name === "CV & LinkedIn Strategy" &&
                    "Complete overhaul of your professional narrative to pass ATS filters and capture recruiter attention."}
                  {pkg.name === "Interview Mastery" &&
                    "One-on-one mock interviews with expert feedback to help you handle high-pressure recruitment."}
                  {pkg.name === "Executive Mentorship" &&
                    "Long-term strategic partnership for leaders navigating complex career transitions or promotions."}
                </p>
                <ul className="space-y-2 mb-8 flex-1">
                  {pkg.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-gray-600"
                    >
                      <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-gray-100 pt-5">
                  <p className="text-2xl font-bold text-gray-900 mb-4">
                    {pkg.price}{" "}
                    <span className="text-sm font-normal text-gray-400">
                      / {pkg.period}
                    </span>
                  </p>
                  <Button
                    asChild
                    className="w-full bg-brand-600 hover:bg-brand-700 text-white rounded-md"
                  >
                    <Link href="/book-consultation">Select Package</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stories of Transformation */}
      <section className="py-20 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Stories of Transformation
              </h2>
              <p className="text-gray-500 max-w-md">
                Hear from professionals who successfully pivoted their careers
                or landed their dream roles using our consulting services.
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm"
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">
                  {t.quote}
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-brand-100 flex items-center justify-center text-brand-700 text-xs font-bold shrink-0">
                    {t.name?.charAt(0) ?? "?"}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      {t.name}
                    </p>
                    <p className="text-xs text-gray-500">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Consulting Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Our Consulting Process
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((s, i) => (
              <div key={i} className="text-center">
                <div className="w-14 h-14 rounded-full bg-brand-50 border-2 border-brand-200 flex items-center justify-center mx-auto mb-4">
                  {s.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-500">
              Everything you need to know about our career services
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-white rounded-lg border border-gray-200 px-6"
              >
                <AccordionTrigger className="text-left font-medium text-gray-900 py-5 hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-gray-500 text-sm leading-relaxed pb-5">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-brand-50 rounded-2xl p-12 border border-brand-100">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Ready to take the next step in your career?
            </h2>
            <p className="text-gray-500 mb-8">
              Book a complimentary 30-minute discovery call and let one of our
              consultants help you build your path forward.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-brand-600 hover:bg-brand-700 text-white rounded-md px-8"
              >
                <Link href="/book-consultation">Book Free Consultation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-md px-8"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
