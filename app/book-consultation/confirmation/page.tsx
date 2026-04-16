import Link from 'next/link';
import { CheckCircle, Calendar, Mail, Phone } from 'lucide-react';

export default function BookingConfirmation() {
  return (
    <div className="min-h-screen bg-white flex flex-col">

      {/* Main confirmation card */}
      <section className="flex-1 flex items-center justify-center py-20 px-4">
        <div className="max-w-lg w-full text-center">

          {/* Icon */}
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-3">
            Booking Request Received!
          </h1>
          <p className="text-gray-600 leading-relaxed mb-8">
            Thank you for reaching out. We've sent a confirmation to your email address and
            a member of our team will be in touch within <strong>1 business day</strong> to
            confirm your consultation.
          </p>

          {/* What happens next */}
          <div className="bg-brand-50 rounded-2xl p-6 border border-brand-100 text-left mb-8">
            <p className="text-sm font-semibold text-gray-900 mb-4">What happens next</p>
            <div className="space-y-3">
              {[
                { icon: <Mail className="w-4 h-4 text-brand-600" />, text: 'Check your inbox for your booking summary email.' },
                { icon: <Phone className="w-4 h-4 text-brand-600" />, text: 'A consultant will call or email within 1 business day to confirm the time.' },
                { icon: <Calendar className="w-4 h-4 text-brand-600" />, text: 'You\'ll receive a calendar invite with a video/call link or directions.' },
              ].map(({ icon, text }, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="mt-0.5 flex-shrink-0">{icon}</div>
                  <p className="text-sm text-gray-600">{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold px-6 py-3 rounded-full transition-colors"
            >
              Back to Home
            </Link>
            <Link
              href="/insights"
              className="inline-flex items-center justify-center gap-2 border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-medium px-6 py-3 rounded-full transition-colors"
            >
              Read our Insights
            </Link>
          </div>

          {/* Help line */}
          <p className="text-xs text-gray-400 mt-8">
            Need to change something?{' '}
            <a href="mailto:hello@ritemconsulting.com" className="text-brand-600 hover:underline">
              hello@ritemconsulting.com
            </a>
            {' '}· <a href="tel:+442079460123" className="text-brand-600 hover:underline">+44 20 7946 0123</a>
          </p>
        </div>
      </section>

    </div>
  );
}
