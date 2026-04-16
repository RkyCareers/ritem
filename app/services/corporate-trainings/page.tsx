"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import PageIntro from "@/components/PageIntro";
import StatsBar from "@/components/StatsBar";
import { ArrowRight, Users, Link2, Globe, MessageSquare } from "lucide-react";
import { useCorporateTraining } from "@/hooks/useContent";
import { urlFor } from "@/lib/sanity";

interface SanityImage {
  _type: "image";
  asset: { _ref: string; _type: "reference" };
  alt?: string;
}

const heroStats = [
  { value: "500+", label: "Organisations Trained" },
  { value: "12,000+", label: "Professionals Upskilled" },
  { value: "96%", label: "Client Satisfaction Rate" },
  { value: "8+ Years", label: "Delivering Results" },
];

const programmes = [
  {
    icon: <Users className="w-6 h-6 text-brand-600" />,
    title: "Leadership Development",
    desc: "Equip your managers with the skills to inspire, lead high-performing teams, and navigate complex organisational landscapes.",
  },
  {
    icon: <Link2 className="w-6 h-6 text-brand-600" />,
    title: "Team Effectiveness",
    desc: "Optimise internal collaboration and communication dynamics to ensure every department operates at peak efficiency.",
  },
  {
    icon: <Globe className="w-6 h-6 text-brand-600" />,
    title: "Change Management",
    desc: "Seamlessly transition through mergers, technology shifts, or cultural evolutions with our structured change framework.",
  },
  {
    icon: <MessageSquare className="w-6 h-6 text-brand-600" />,
    title: "Communication Skills",
    desc: "Master the art of negotiation, public speaking, and internal clarity to ensure your message is heard and understood.",
  },
];

const approachSteps = [
  {
    num: 1,
    title: "Discover",
    desc: "We audit your current talent gap and organisational challenges.",
  },
  {
    num: 2,
    title: "Design",
    desc: "Crafting a bespoke curriculum aligned with your specific KPIs.",
  },
  {
    num: 3,
    title: "Deliver",
    desc: "Expert-led workshops and immersive learning experiences.",
  },
  {
    num: 4,
    title: "Embed",
    desc: "Coaching and tools to ensure learning translates to behavior.",
  },
  {
    num: 5,
    title: "Evaluate",
    desc: "Measuring ROI and impact on organisational performance.",
  },
];

export default function CorporateTraining() {
  const { data: corporateData, isLoading } = useCorporateTraining();

  const getSafeImageUrl = (image: SanityImage) =>
    image?.asset?._ref ? urlFor(image).url() : "/images/engagement.jpg";
  const imageAlt = corporateData?.image?.alt || "Corporate training";

  if (isLoading) {
    return (
      <div className="min-h-screen animate-pulse">
        <div className="h-72 bg-white" />
        <div className="h-16 bg-brand-600" />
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
            corporateData?.image
              ? getSafeImageUrl(corporateData.image)
              : "/images/engagement.jpg"
          }
          alt={imageAlt}
          fill
          priority
          className="object-cover object-top"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 h-full flex flex-col justify-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
            <p className="text-xs font-semibold text-brand-200 uppercase tracking-widest mb-3">
              Corporate Solutions
            </p>
            <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 max-w-2xl">
              {corporateData?.pageTitle ? (
                <>
                  {corporateData.pageTitle}{" "}
                  <span className="text-brand-200">
                    {corporateData.pageSubtitle}
                  </span>
                </>
              ) : (
                <>
                  Upskill your team.{" "}
                  <span className="text-brand-200">Drive real change.</span>
                </>
              )}
            </h1>
            <p className="text-lg text-gray-200 leading-relaxed mb-6 max-w-xl">
              {corporateData?.pageDescription ||
                "Empower your workforce with Ritem Consulting's bespoke training programs. We bridge the gap between current skills and future-ready expertise through strategic, results-driven organisational learning."}
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                asChild
                size="lg"
                className="bg-brand-600 hover:bg-brand-700 text-white rounded-md px-6"
              >
                <Link href="/book-consultation">Book a Free Consultation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white/10 rounded-md px-6"
              >
                <Link href="/contact">Download Brochure</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <StatsBar stats={heroStats} />

      <PageIntro
        badge="Corporate Training"
        heading={
          <>
            Programmes That Drive Real{" "}
            <span className="text-brand-600">Organisational Change</span>
          </>
        }
        description={
          corporateData?.pageDescription ||
          "Empower your workforce with Ritem Consulting's bespoke training programs. We bridge the gap between current skills and future-ready expertise through strategic, results-driven organisational learning."
        }
        image="/images/engagement.jpg"
        imageAlt={imageAlt}
        ctaText="Request a Brochure"
        ctaHref="/contact"
      />

      {/* Training Programmes */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Training programmes built around your goals
            </h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Every programme is tailored to your organisation&apos;s needs,
              culture, and growth objectives. Choose from our core offerings or
              request a fully bespoke solution.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {(corporateData?.trainingPrograms?.length
              ? corporateData.trainingPrograms.map(
                  (p: { programName: string; description: string }) => ({
                    icon: <Globe className="w-6 h-6 text-brand-600" />,
                    title: p.programName,
                    desc: p.description,
                  }),
                )
              : programmes
            ).map(
              (
                prog: { icon: React.ReactNode; title: string; desc: string },
                i: number,
              ) => (
                <div
                  key={i}
                  className="border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow"
                >
                  <div className="mb-4">{prog.icon}</div>
                  <h3 className="font-bold text-gray-900 mb-2">{prog.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">
                    {prog.desc}
                  </p>
                  <Link
                    href="/book-consultation"
                    className="flex items-center gap-1 text-sm font-medium text-brand-600 hover:underline"
                  >
                    Learn more <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Our Approach */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Our Approach
            </h2>
            <p className="text-brand-600 font-medium">
              How we design and deliver your programme
            </p>
            <p className="text-gray-500 mt-3 max-w-2xl">
              We follow a proven five-stage model to ensure every programme is
              relevant, impactful, and embedded in your workplace — not just a
              one-off event.
            </p>
          </div>
          <div className="grid sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {approachSteps.map((s) => (
              <div key={s.num} className="text-center">
                <div className="w-12 h-12 rounded-full bg-brand-600 text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
                  {s.num}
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

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-50 rounded-2xl p-12 text-center border border-brand-100">
            <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Ready to invest in your team&apos;s growth?
            </h2>
            <p className="text-gray-500 mb-8">
              Contact our corporate training specialists today to discuss your
              requirements and get a tailored proposal for your organisation.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-brand-600 hover:bg-brand-700 text-white rounded-md px-8"
              >
                <Link href="/book-consultation">Book a Consultation</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-md px-8"
              >
                <Link href="/contact">Contact Sales</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
