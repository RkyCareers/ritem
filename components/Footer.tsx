"use client";

import Link from "next/link";
import { Linkedin, Facebook, Twitter, Instagram } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="w-24 h-24 relative mb-4">
              <Image
                src="/logos/logo.png"
                alt="Ritem Consulting"
                fill
                className="object-contain brightness-0 invert"
                sizes="96px"
              />
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Expert strategic consulting, talent recruitment, and professional
              training solutions tailored for the UK market.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                aria-label="Facebook"
                className="text-gray-400 hover:text-brand-600 transition-colors duration-200"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className="text-gray-400 hover:text-brand-600 transition-colors duration-200"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-brand-600 transition-colors duration-200"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-gray-400 hover:text-brand-600 transition-colors duration-200"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-white text-base mb-4">
              Services
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/services/career-consultancy"
                  className="text-gray-400 hover:text-brand-600 text-sm transition-colors duration-200"
                >
                  Career Consulting
                </Link>
              </li>
              <li>
                <Link
                  href="/services/corporate-trainings"
                  className="text-gray-400 hover:text-brand-600 text-sm transition-colors duration-200"
                >
                  Corporate Training
                </Link>
              </li>
              <li>
                <Link
                  href="/services/staff-recruitment"
                  className="text-gray-400 hover:text-brand-600 text-sm transition-colors duration-200"
                >
                  Staff Recruitment
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-white text-base mb-4">Company</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-gray-400 hover:text-brand-600 text-sm transition-colors duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/insights"
                  className="text-gray-400 hover:text-brand-600 text-sm transition-colors duration-200"
                >
                  Insights
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-gray-400 hover:text-brand-600 text-sm transition-colors duration-200"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-white text-base mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>20 King's Road, London, SW1A 1AA</li>
              <li>
                <a
                  href="tel:+442079460123"
                  className="hover:text-brand-600 transition-colors duration-200"
                >
                  +44 20 7946 0123
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@ritemconsulting.com"
                  className="hover:text-brand-600 transition-colors duration-200"
                >
                  info@ritemconsulting.com
                </a>
              </li>
              <li className="text-gray-500">Mon–Fri: 09:00–17:30 GMT</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2024 Ritem Consulting Portal. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link
              href="/privacy"
              className="text-gray-500 hover:text-brand-600 text-sm transition-colors duration-200"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-gray-500 hover:text-brand-600 text-sm transition-colors duration-200"
            >
              Terms of Service
            </Link>
            <button
              onClick={() =>
                window.dispatchEvent(new Event("open-cookie-settings"))
              }
              className="text-gray-500 hover:text-brand-600 text-sm transition-colors duration-200"
            >
              Cookie Settings
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
