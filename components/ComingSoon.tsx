import Link from "next/link";
import { Clock } from "lucide-react";

interface ComingSoonProps {
  title?: string;
  message?: string;
}

export default function ComingSoon({
  title = "Coming Soon",
  message = "We're working hard to bring you this page. Check back soon for updates.",
}: ComingSoonProps) {
  return (
    <section className="flex-1 flex items-center justify-center py-24 px-4">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 bg-brand-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <Clock className="w-8 h-8 text-brand-600" />
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3">{title}</h1>
        <p className="text-gray-600 leading-relaxed mb-8">{message}</p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
          >
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-medium px-6 py-3 rounded-full transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
