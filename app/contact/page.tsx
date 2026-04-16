"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ContactFormData, contactFormSchema } from "@/lib/schemas/validations";
import { useContactUs, useFaqs } from "@/hooks/useContent";
import Link from "next/link";
import Image from "next/image";

interface ContactInfoItem {
  title: string;
  details: string[];
}

interface ContactUsData {
  pageTitle: string;
  pageSubtitle: string;
  pageDescription: string;
  contactInfo: ContactInfoItem[];
}

// ─── FAQ accordion ─────────────────────────────────────────────────────────────
interface FaqItem {
  _id: string;
  question: string;
  answer: string;
  category?: string;
  order?: number;
}

const FALLBACK_FAQS: FaqItem[] = [
  {
    _id: "f1",
    question: "What is the typical response time?",
    answer:
      "We aim to respond to all standard enquiries within one business day. For urgent recruitment or training needs, please use our direct phone line for immediate assistance.",
  },
  {
    _id: "f2",
    question: "Do you offer virtual consultations?",
    answer:
      "Yes. All initial consultations can be conducted via video call (Microsoft Teams or Zoom). We will send you a secure meeting link upon confirmation.",
  },
  {
    _id: "f3",
    question: "Is parking available at the London office?",
    answer:
      "Our office is located on King's Road with several NCP car parks within a 5-minute walk. Public transport is also highly convenient — we're near Sloane Square tube station.",
  },
];

function FAQAccordion() {
  const [open, setOpen] = useState<string | null>(null);
  const { data: faqData } = useFaqs();
  const faqs: FaqItem[] = faqData?.length
    ? (faqData as FaqItem[])
    : FALLBACK_FAQS;

  return (
    <div className="mt-10">
      <h2 className="text-xl font-bold text-gray-900 mb-4">
        Frequently Asked Questions
      </h2>
      <div className="space-y-3">
        {faqs.map((faq) => (
          <div
            key={faq._id}
            className="border border-gray-200 rounded-lg overflow-hidden"
          >
            <button
              onClick={() => setOpen(open === faq._id ? null : faq._id)}
              className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-medium text-gray-900 hover:bg-gray-50 transition-colors"
            >
              {faq.question}
              {open === faq._id ? (
                <ChevronUp className="w-4 h-4 text-gray-500 flex-shrink-0 ml-2" />
              ) : (
                <ChevronDown className="w-4 h-4 text-gray-500 flex-shrink-0 ml-2" />
              )}
            </button>
            {open === faq._id && (
              <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function Contact() {
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { data: contactData, isLoading, error } = useContactUs();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const getIconForTitle = (title: string) => {
    const map: Record<string, React.JSX.Element> = {
      "Office Location": <MapPin className="w-5 h-5" />,
      "Phone Numbers": <Phone className="w-5 h-5" />,
      "Email Addresses": <Mail className="w-5 h-5" />,
      "Business Hours": <Clock className="w-5 h-5" />,
    };
    return map[title] || <MapPin className="w-5 h-5" />;
  };

  const contactInfo = contactData?.contactInfo?.length
    ? contactData.contactInfo.map((item: ContactInfoItem) => ({
        icon: getIconForTitle(item.title),
        title: item.title,
        details: item.details.filter((d: string) => d.trim() !== ""),
      }))
    : [
        {
          icon: <MapPin className="w-5 h-5" />,
          title: "Visit Us",
          details: ["20 King's Road", "London, SW1A 1AA", "United Kingdom"],
        },
        {
          icon: <Phone className="w-5 h-5" />,
          title: "Call Us",
          details: ["+44 20 7946 0123", "Direct line for urgent consultations"],
        },
        {
          icon: <Clock className="w-5 h-5" />,
          title: "Business Hours",
          details: [
            "Monday – Friday: 09:00 – 17:30",
            "Saturday – Sunday: Closed",
            "All times in GMT/BST",
          ],
        },
      ];

  const departmentEmails = [
    { dept: "Career Services", email: "careers@ritem.co.uk" },
    { dept: "Corporate Training", email: "training@ritemconsulting.com" },
    { dept: "Staff Recruitment", email: "recruitment@ritemconsulting.com" },
  ];

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to send");
      setIsSubmitted(true);
      reset();
      setTimeout(() => setIsSubmitted(false), 6000);
    } catch {
      alert("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen animate-pulse">
        <div className="h-48 bg-brand-50"></div>
        <div className="max-w-7xl mx-auto px-4 py-20 grid lg:grid-cols-2 gap-12">
          <div className="h-96 bg-gray-100 rounded-xl"></div>
          <div className="h-96 bg-gray-100 rounded-xl"></div>
        </div>
      </div>
    );
  }

  const data: ContactUsData | null = contactData;

  return (
    <div className="min-h-screen">
      {/* ── Hero ── */}
      <section className="relative h-[50vh] min-h-[360px] overflow-hidden">
        <Image
          src="/images/culture.jpeg"
          alt="Contact us"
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
              <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                Connect With Our <span className="text-brand-200">Experts</span>
              </h1>
              <p className="text-lg text-gray-200 max-w-2xl">
                {data?.pageDescription ||
                  "Whether you're looking to accelerate your career, upscale your corporate team, or find top-tier talent, our London-based consultants are here to provide tailored strategic guidance."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Form + Info ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left — Form + FAQ */}
            <div
              className={`transform transition-all duration-1000 ${isVisible ? "translate-x-0 opacity-100" : "-translate-x-10 opacity-0"}`}
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Send an Enquiry
              </h2>
              <p className="text-gray-600 text-sm mb-8">
                Complete the form below and one of our sector-specific
                consultants will be in touch.
              </p>

              {isSubmitted && (
                <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-800 font-medium text-sm">
                    Thank you! Your enquiry has been received. We will be in
                    touch within one business day.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      First Name *
                    </label>
                    <Input placeholder="John" {...register("firstName")} />
                    {errors.firstName && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.firstName.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Last Name
                    </label>
                    <Input placeholder="Doe" {...register("lastName")} />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Email *
                    </label>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-xs mt-1">
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Phone
                    </label>
                    <Input
                      placeholder="+44 20 7946 0123"
                      {...register("phone")}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Subject
                  </label>
                  <Input
                    placeholder="How can we help you?"
                    {...register("subject")}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Your Message *
                  </label>
                  <Textarea
                    placeholder="Please describe your enquiry in detail..."
                    rows={5}
                    {...register("message")}
                  />
                  {errors.message && (
                    <p className="text-red-500 text-xs mt-1">
                      {errors.message.message}
                    </p>
                  )}
                </div>

                {/* GDPR consent */}
                <div className="flex items-start gap-3">
                  <input
                    type="checkbox"
                    id="consent"
                    required
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-600"
                  />
                  <label
                    htmlFor="consent"
                    className="text-xs text-gray-600 leading-relaxed"
                  >
                    By submitting this form, you agree to our{" "}
                    <Link
                      href="/privacy"
                      className="text-brand-600 hover:underline"
                    >
                      privacy policy
                    </Link>{" "}
                    and{" "}
                    <Link
                      href="/terms"
                      className="text-brand-600 hover:underline"
                    >
                      terms of service
                    </Link>
                    .
                  </label>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-brand-600 hover:bg-brand-700 text-white"
                  size="lg"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Sending…" : "Submit Enquiry"}
                </Button>
              </form>

              <FAQAccordion />
            </div>

            {/* Right — Office info + Department emails */}
            <div
              className={`transform transition-all duration-1000 delay-300 ${isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"}`}
            >
              <div className="bg-gray-50 rounded-2xl p-8 mb-8">
                <h2 className="text-xl font-bold text-gray-900 mb-6">
                  Office Information
                </h2>
                <p className="text-sm text-gray-500 mb-6">
                  Our London headquarters and verified contact channels.
                </p>
                <div className="space-y-6">
                  {contactInfo.map((info: any) => (
                    <div key={info.title} className="flex items-start gap-4">
                      <div className="w-10 h-10 bg-brand-100 rounded-lg flex items-center justify-center flex-shrink-0 text-brand-600">
                        {info.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm mb-1">
                          {info.title}
                        </p>
                        {info.details.map((d: string, i: number) => (
                          <p key={i} className="text-gray-600 text-sm">
                            {d}
                          </p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct department emails */}
              <div className="bg-gray-50 rounded-2xl p-8 mb-8">
                <div className="flex items-center gap-2 mb-5">
                  <Mail className="w-4 h-4 text-brand-600" />
                  <h3 className="font-bold text-gray-900 text-sm">
                    Direct Department Emails
                  </h3>
                </div>
                <div className="space-y-3">
                  {departmentEmails.map((d) => (
                    <div
                      key={d.dept}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-gray-600">{d.dept}:</span>
                      <a
                        href={`mailto:${d.email}`}
                        className="text-brand-600 hover:underline font-medium"
                      >
                        {d.email}
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Map placeholder */}
              <div className="rounded-2xl overflow-hidden border border-gray-200">
                <div className="bg-gray-100 h-64 flex flex-col items-center justify-center">
                  <MapPin className="w-10 h-10 text-brand-600 mb-3" />
                  <p className="font-semibold text-gray-700 text-sm">
                    Ritem Consulting
                  </p>
                  <p className="text-gray-500 text-xs mt-1">
                    20 King's Road, London, SW1A 1AA
                  </p>
                  <a
                    href="https://maps.google.com/?q=20+King's+Road+London"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 text-brand-600 text-xs font-medium hover:underline"
                  >
                    Open in Google Maps →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-16 bg-brand-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            Ready to start your journey?
          </h2>
          <p className="text-brand-100 mb-8">
            Skip the form and book a direct consultation with our lead
            consultants today.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-brand-600 hover:bg-gray-100 rounded-full px-8"
          >
            <Link href="/book-consultation">Book My Consultation Now</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
