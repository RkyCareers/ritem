"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import PageIntro from "@/components/PageIntro";
import StatsBar from "@/components/StatsBar";

export default function Careers() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);
  return (
    <div className="min-h-screen py-20">
      {/* Hero Section */}
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <Image
          src="/images/career-3.jpg"
          alt="Careers"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 h-full flex flex-col justify-end">
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
            <div
              className={`transform transition-all duration-1000 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-white mb-4">
                Staff <span className="text-brand-200">Recruitment</span>
              </h1>
              <p className="text-xl text-gray-200 max-w-3xl leading-relaxed">
                From Ambition to Achievement. Professional Support. Strategic
                Planning. Career Growth
              </p>
            </div>
          </div>
        </div>
      </section>

      <StatsBar
        stats={[
          { value: "50+", label: "Team Members" },
          { value: "4.8/5", label: "Glassdoor Rating" },
          { value: "25+", label: "Countries" },
          { value: "92%", label: "Employee Retention" },
        ]}
      />

      <PageIntro
        badge="Join Our Team"
        heading={
          <>
            Build Your Career at{" "}
            <span className="text-brand-600">Ritem Consulting</span>
          </>
        }
        description="Be part of a team that is transforming workplace cultures around the world. We are always looking for passionate HR professionals to join our mission."
        image="/images/culture.jpeg"
        imageAlt="Ritem Consulting team"
        ctaText="View Openings"
        ctaHref="/jobs"
      />

      <div className="max-w-7xl mx-auto p-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="mt-12">
            <p className="text-lg text-gray-600">
              Career opportunities coming soon. Check back for exciting
              openings!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
