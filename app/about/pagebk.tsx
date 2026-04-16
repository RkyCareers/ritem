"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import PageIntro from "@/components/PageIntro";
import StatsBar from "@/components/StatsBar";
import { Users, Target, Award } from "lucide-react";
import { useAboutUs, useTeam } from "@/hooks/useContent";
import { urlFor } from "@/lib/sanity";

interface TeamMember {
  _id: string;
  name: string;
  role: string;
  bio: string;
  image?: any;
}

const FALLBACK_TEAM: TeamMember[] = [
  {
    _id: "t1",
    name: "Elizabeth Ritem",
    role: "Founder & Managing Partner",
    bio: "With over 20 years of experience in executive search and corporate strategy, Elizabeth founded Ritem.",
    image: null,
  },
  {
    _id: "t2",
    name: "Dr. Alistair Vance",
    role: "Head of Corporate Training",
    bio: "A specialist in organisational psychology, Alistair leads our training division, focusing on leadership.",
    image: null,
  },
  {
    _id: "t3",
    name: "Sarah Chen",
    role: "Senior Career Consultant",
    bio: "Sarah helps senior executives navigate career transitions with precision and strategic branding.",
    image: null,
  },
  {
    _id: "t4",
    name: "Marcus Thorne",
    role: "Director of Recruitment",
    bio: "Marcus oversees our technical and finance recruitment arms, ensuring Ritem remains the first choice.",
    image: null,
  },
];

const FALLBACK_IMAGES: Record<string, string> = {
  t1: "/images/culture.jpeg",
  t2: "/images/engagement.jpg",
  t3: "/images/career-1.jpg",
  t4: "/images/staff-recruitment.jpg",
};

export default function About() {
  const { data: aboutUs, isLoading, error } = useAboutUs();
  const { data: teamData } = useTeam();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const getSafeImageUrl = () => {
    if (aboutUs?.image?.asset?._ref) return urlFor(aboutUs.image).url();
    return "/images/about_us.webp";
  };

  const values = [
    {
      icon: <Users className="w-8 h-8 text-brand-600" />,
      title: aboutUs?.values?.[0]?.missionTitle || "Our Mission",
      description:
        aboutUs?.values?.[0]?.missionDescription ||
        "To empower organisations and professionals across the United Kingdom through innovative strategic solutions and ethical consulting practices that drive sustainable growth.",
    },
    {
      icon: <Target className="w-8 h-8 text-brand-600" />,
      title: aboutUs?.values?.[0]?.visionTitle || "Our Vision",
      description:
        aboutUs?.values?.[0]?.visionDescription ||
        "To be the premier partner for corporate transformation, recognised globally for our commitment to excellence, integrity, and the development of future leaders.",
    },
    {
      icon: <Award className="w-8 h-8 text-brand-600" />,
      title: aboutUs?.values?.[0]?.coreValuesTitle || "Our Values",
      description:
        aboutUs?.values?.[0]?.coreValuesDescription ||
        "Integrity, Precision, and Partnership. We operate with radical transparency, ensuring our clients receive data-driven insights and unwavering professional support.",
    },
  ];

  const timeline = [
    {
      year: "2014",
      side: "right",
      title: "Foundation in London",
      description:
        "Elizabeth Ritem establishes the firm in Marylebone, focusing initially on executive search for the burgeoning fintech sector.",
    },
    {
      year: "2017",
      side: "left",
      title: "Corporate Training Launch",
      description:
        "Expansion into structured corporate development programmes following the appointment of Dr. Alistair Vance as Practice Lead.",
    },
    {
      year: "2020",
      side: "right",
      title: "Resilience First Initiative",
      description:
        "Pivoted to support UK businesses through unprecedented global shifts, introducing digital-first consulting and remote leadership frameworks.",
    },
    {
      year: "2023",
      side: "left",
      title: "UK Excellence Award",
      description:
        "Recognised as 'Boutique Consulting Firm of the Year' for our innovative approach to senior career transition management.",
    },
  ];

  const team: TeamMember[] = teamData?.length
    ? (teamData as TeamMember[])
    : FALLBACK_TEAM;

  const getMemberImage = (member: TeamMember) => {
    if (member.image?.asset?._ref) return urlFor(member.image).url();
    return FALLBACK_IMAGES[member._id] ?? "/images/culture.jpeg";
  };

  if (isLoading) {
    return (
      <div className="min-h-screen animate-pulse">
        <div className="h-96 bg-gray-100"></div>
        <div className="max-w-7xl mx-auto px-4 py-20">
          <div className="h-8 bg-gray-200 rounded w-64 mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-red-600">Error loading content</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* ── Hero ── */}
      <section className="relative h-[60vh] min-h-[400px] overflow-hidden">
        <Image
          src={getSafeImageUrl()}
          alt="Ritem Consulting team"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 h-full flex flex-col justify-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
            <div
              className={`transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              <p className="text-sm font-medium text-brand-200 uppercase tracking-wide mb-3">
                Our Story
              </p>
              <h1 className="text-4xl lg:text-5xl font-bold text-white leading-tight mb-4 max-w-2xl">
                Pioneering <span className="text-brand-200">Excellence</span> in
                UK Strategic Consulting
              </h1>
              <p className="text-lg text-gray-200 leading-relaxed mb-6 max-w-xl">
                {aboutUs?.description ||
                  "Founded in the heart of London, Ritem Consulting provides world-class expertise in talent acquisition, corporate development, and career strategy. We believe that true success is built on the synergy of professional rigour and human-centric values."}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-brand-600 hover:bg-brand-700 text-white"
                >
                  <Link href="/book-consultation">Work With Us</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-transparent border-white text-white hover:bg-white/10"
                >
                  <Link href="/services">View Services</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <StatsBar
        stats={[
          { value: "500+", label: "Clients Served" },
          { value: "15+", label: "Years Experience" },
          { value: "98%", label: "Satisfaction Rate" },
          { value: "3", label: "Core Services" },
        ]}
      />

      <PageIntro
        badge="Our Mission"
        heading={
          <>
            Building Lasting Partnerships Through{" "}
            <span className="text-brand-600">Trust &amp; Results</span>
          </>
        }
        description={
          aboutUs?.description ||
          "Founded in the heart of London, Ritem Consulting provides world-class expertise in talent acquisition, corporate development, and career strategy. We believe that true success is built on the synergy of professional rigour and human-centric values."
        }
        image="/images/culture.jpeg"
        imageAlt="Ritem Consulting culture"
        ctaText="Work With Us"
        ctaHref="/book-consultation"
      />

      {/* ── Mission / Vision / Values ── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <div
                key={v.title}
                className={`bg-white rounded-xl p-8 shadow-sm transform transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="mb-4">{v.icon}</div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">
                  {v.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {v.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
            The Ritem Journey
          </h2>
          <div className="w-12 h-1 bg-brand-600 mx-auto mb-4"></div>
          <p className="text-gray-600 mb-16 max-w-2xl mx-auto">
            A decade of growth, expertise, and successful partnerships that have
            shaped the UK consulting landscape.
          </p>

          <div className="relative">
            {/* vertical line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-brand-100 -translate-x-1/2"></div>

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex items-center gap-8 ${item.side === "left" ? "flex-row-reverse" : "flex-row"}`}
                >
                  {/* Content card */}
                  <div className="w-5/12 text-left">
                    <div
                      className={`bg-white border border-gray-100 rounded-xl p-6 shadow-sm ${item.side === "left" ? "text-right" : "text-left"}`}
                    >
                      <p className="text-brand-600 font-bold text-sm mb-1">
                        {item.year}
                      </p>
                      <h3 className="font-bold text-gray-900 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Centre dot */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-brand-600 text-white text-xs font-bold flex items-center justify-center z-10">
                    {String(i + 1).padStart(2, "0")}
                  </div>

                  {/* Spacer */}
                  <div className="w-5/12"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Leadership Team ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
                Meet Our Leadership Team
              </h2>
              <p className="text-gray-600 max-w-xl">
                Expertise, passion, and a commitment to your success. Our
                partners bring decades of combined experience across diverse
                industries.
              </p>
            </div>
            <Link
              href="/contact"
              className="hidden md:inline-flex items-center text-brand-600 text-sm font-medium hover:underline"
            >
              Contact Leadership →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <div
                key={member.name}
                className={`transform transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-4">
                  <Image
                    src={getMemberImage(member)}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, 25vw"
                  />
                </div>
                <h3 className="font-bold text-gray-900">{member.name}</h3>
                <p className="text-sm font-medium text-brand-600 mb-2">
                  {member.role}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {member.bio}
                </p>
                <button className="mt-3 text-sm text-brand-600 font-medium hover:underline">
                  View Profile →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Ready to accelerate your growth?
          </h2>
          <p className="text-gray-600 mb-8">
            Book a complimentary strategy session with one of our consultants
            today and discover the Ritem difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-brand-600 hover:bg-brand-700 text-white"
            >
              <Link href="/book-consultation">Book Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Enquire Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
