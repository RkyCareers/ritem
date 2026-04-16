"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import PageIntro from "@/components/PageIntro";
import StatsBar from "@/components/StatsBar";
import {
  CheckCircle,
  ArrowRight,
  Briefcase,
  Users,
  BookOpen,
} from "lucide-react";

const services = [
  {
    icon: <Briefcase className="w-6 h-6 text-white" />,
    label: "Career Consultancy",
    image: "/images/career-1.jpg",
    href: "/services/career-consultancy",
    tagline: "From Ambition to Achievement",
    description:
      "Whether you are a recent graduate or a senior executive planning your next move, our career consultants provide personalised, strategic guidance that gets results.",
    features: [
      "One-to-one career coaching sessions",
      "CV and LinkedIn profile optimisation",
      "Interview preparation and mock sessions",
      "Executive career transition management",
      "Job search strategy and networking coaching",
    ],
  },
  {
    icon: <Users className="w-6 h-6 text-white" />,
    label: "Corporate Training",
    image: "/images/engagement.jpg",
    href: "/services/corporate-trainings",
    tagline: "Invest in Your People, Invest in Growth",
    description:
      "High-impact, customised training programmes delivered in-house or online. Our expert facilitators bring real-world experience to every session — so your team leaves better equipped to perform.",
    features: [
      "Leadership and management development",
      "Communication and presentation skills",
      "Digital transformation readiness",
      "Team effectiveness and collaboration",
      "Certification provided upon completion",
    ],
  },
  {
    icon: <BookOpen className="w-6 h-6 text-white" />,
    label: "Staff Recruitment",
    image: "/images/staff-recruitment.jpg",
    href: "/services/staff-recruitment",
    tagline: "The Right Person, Right Role, Right Now",
    description:
      "End-to-end recruitment solutions from candidate sourcing to placement. Our rigorous screening process ensures you receive a shortlist of professionals who are not just qualified — but the right cultural fit.",
    features: [
      "Executive and senior-level search",
      "Permanent, contract, and interim placements",
      "Sector specialists across finance, tech, and more",
      "Thorough competency-based screening",
      "90-day placement guarantee",
    ],
  },
];

export default function Services() {
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <Image
          src="/images/staff-recruitment.jpg"
          alt="Our services"
          fill
          priority
          className="object-cover object-top"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 h-full flex flex-col justify-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
            <div
              className={`max-w-2xl transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              <p className="text-xs font-semibold text-brand-200 uppercase tracking-widest mb-3">
                What We Do
              </p>
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                Services Built for{" "}
                <span className="text-brand-200">Professional Excellence</span>
              </h1>
              <p className="text-lg text-gray-200 leading-relaxed">
                Three specialist practice areas. One consistent promise:
                strategic, human-centred consulting that delivers measurable
                results for individuals and organisations alike.
              </p>
            </div>
          </div>
        </div>
      </section>

      <StatsBar
        stats={[
          { value: "3", label: "Core Practice Areas" },
          { value: "500+", label: "Organisations Served" },
          { value: "98%", label: "Client Satisfaction" },
          { value: "15+", label: "Years Experience" },
        ]}
      />

      <PageIntro
        badge="Why Choose Us"
        heading={
          <>
            Strategic, Human-Centred Consulting That{" "}
            <span className="text-brand-600">Delivers Results</span>
          </>
        }
        description="With over 15 years of experience in the UK market, our consultants combine deep industry knowledge with a personalised approach. We don't just provide services — we build partnerships that drive measurable outcomes."
        image="/images/hrconsult.webp"
        imageAlt="Ritem Consulting services"
        ctaText="Book a Consultation"
        ctaHref="/book-consultation"
      />

      {/* Services — alternating layout */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {services.map((s, i) => (
            <div
              key={s.label}
              className={`grid lg:grid-cols-2 gap-16 items-center ${i % 2 === 1 ? "lg:flex lg:flex-row-reverse" : ""}`}
            >
              {/* Image */}
              <div
                className={`transform transition-all duration-1000 ${isVisible ? "translate-x-0 opacity-100" : i % 2 === 0 ? "-translate-x-10 opacity-0" : "translate-x-10 opacity-0"}`}
                style={{ transitionDelay: "150ms" }}
              >
                <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3]">
                  <Image
                    src={s.image}
                    alt={s.label}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-brand-600 text-white text-sm font-medium px-3 py-1.5 rounded-lg">
                    {s.icon}
                    {s.label}
                  </div>
                </div>
              </div>

              {/* Text */}
              <div
                className={`transform transition-all duration-1000 ${isVisible ? "translate-x-0 opacity-100" : i % 2 === 0 ? "translate-x-10 opacity-0" : "-translate-x-10 opacity-0"}`}
                style={{ transitionDelay: "300ms" }}
              >
                <p className="text-sm font-medium text-brand-600 mb-2">
                  {s.tagline}
                </p>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">
                  {s.label}
                </h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {s.description}
                </p>
                <ul className="space-y-2 mb-8">
                  {s.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-3 text-sm text-gray-700"
                    >
                      <CheckCircle className="w-4 h-4 text-brand-600 mt-0.5 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  asChild
                  className="bg-brand-600 hover:bg-brand-700 text-white rounded-full px-6"
                >
                  <Link href={s.href}>
                    Explore {s.label} <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Ritem strip */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Why Choose Ritem Consulting?
            </h2>
            <p className="text-gray-600 max-w-xl mx-auto text-sm">
              Boutique expertise. London-based. Focused exclusively on what
              matters most — your outcomes.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { stat: "500+", label: "Clients Helped" },
              { stat: "98%", label: "Client Satisfaction" },
              { stat: "15+", label: "Years of Experience" },
              { stat: "90-Day", label: "Placement Guarantee" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-white rounded-xl p-6 text-center shadow-sm border border-gray-100"
              >
                <p className="text-3xl font-bold text-brand-600 mb-1">
                  {item.stat}
                </p>
                <p className="text-sm text-gray-600">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-brand-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Not sure which service is right for you?
          </h2>
          <p className="text-brand-100 mb-8">
            Book a free 30-minute discovery call and let one of our consultants
            help you decide.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-white text-brand-600 hover:bg-gray-100 rounded-full px-8"
            >
              <Link href="/book-consultation">Book a Free Consultation</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-brand-700 rounded-full px-8"
            >
              <Link href="/contact" className="bg-brand-700">
                Contact Us
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
