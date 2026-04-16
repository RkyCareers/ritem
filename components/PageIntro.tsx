import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Stat {
  value: string;
  label: string;
}

interface PageIntroProps {
  badge: string;
  heading: React.ReactNode;
  description: string;
  stats?: Stat[];
  image: string;
  imageAlt?: string;
  ctaText?: string;
  ctaHref?: string;
}

export default function PageIntro({
  badge,
  heading,
  description,
  stats,
  image,
  imageAlt = "",
  ctaText,
  ctaHref,
}: PageIntroProps) {
  return (
    <section className="py-14 2xl:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 2xl:gap-16 items-center">
          {/* Left — text & stats */}
          <div>
            <span className="inline-block text-sm font-medium text-brand-600 bg-brand-50 px-3 py-1 rounded-full mb-5">
              {badge}
            </span>
            <h2 className="text-3xl lg:text-4xl 2xl:text-5xl font-bold text-gray-900 leading-tight mb-5">
              {heading}
            </h2>
            <p className="text-gray-600 2xl:text-lg leading-relaxed mb-8">
              {description}
            </p>

            {stats && stats.length > 0 && (
              <div className="flex flex-wrap gap-10 mb-8">
                {stats.map((s) => (
                  <div key={s.label}>
                    <p className="text-3xl font-bold text-brand-600">
                      {s.value}
                    </p>
                    <p className="text-sm text-gray-500">{s.label}</p>
                  </div>
                ))}
              </div>
            )}

            {ctaText && ctaHref && (
              <Link
                href={ctaHref}
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-900 border border-gray-200 rounded-full px-5 py-2.5 hover:bg-gray-50 transition-colors"
              >
                {ctaText} <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>

          {/* Right — image */}
          <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
