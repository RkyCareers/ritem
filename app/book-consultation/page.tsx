'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { CheckCircle, ChevronRight, ChevronLeft, Briefcase, Users, BookOpen } from 'lucide-react';

// ── Types ────────────────────────────────────────────────────────────────────

const schema = z.object({
  service: z.string().min(1, 'Please select a service'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  email: z.string().email('Valid email required'),
  phone: z.string().optional(),
  company: z.string().optional(),
  preferredDate: z.string().min(1, 'Please choose a date'),
  preferredTime: z.string().min(1, 'Please choose a time'),
  format: z.string().min(1, 'Please choose a format'),
  message: z.string().optional(),
  consent: z.boolean().refine((v) => v === true, 'You must agree to be contacted'),
});

type FormData = z.infer<typeof schema>;

// ── Constants ────────────────────────────────────────────────────────────────

const SERVICES = [
  {
    value: 'career-consultancy',
    label: 'Career Consultancy',
    desc: 'One-to-one coaching, CV rewriting, interview prep, and career strategy.',
    icon: <Briefcase className="w-6 h-6" />,
  },
  {
    value: 'corporate-training',
    label: 'Corporate Training',
    desc: 'Bespoke training programmes for leadership, communication, and team effectiveness.',
    icon: <BookOpen className="w-6 h-6" />,
  },
  {
    value: 'staff-recruitment',
    label: 'Staff Recruitment',
    desc: 'End-to-end recruitment for permanent, contract, and interim roles.',
    icon: <Users className="w-6 h-6" />,
  },
];

const TIME_SLOTS = [
  '09:00 – 09:30', '09:30 – 10:00', '10:00 – 10:30', '10:30 – 11:00',
  '11:00 – 11:30', '11:30 – 12:00', '14:00 – 14:30', '14:30 – 15:00',
  '15:00 – 15:30', '15:30 – 16:00', '16:00 – 16:30',
];

const FORMATS = [
  { value: 'Video call (Zoom/Teams)', label: 'Video call', sub: 'Zoom or Microsoft Teams' },
  { value: 'Phone call', label: 'Phone call', sub: 'We call you at your preferred number' },
  { value: 'In-person (London)', label: 'In-person', sub: 'Our London office, SW1A 1AA' },
];

const STEPS = ['Service', 'Your Details', 'Schedule', 'Review'];

// ── Step indicator ───────────────────────────────────────────────────────────

function StepBar({ current }: { current: number }) {
  return (
    <div className="flex items-center justify-center gap-0 mb-10">
      {STEPS.map((label, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <div key={label} className="flex items-center">
            <div className="flex flex-col items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                done ? 'bg-brand-600 text-white' : active ? 'bg-brand-600 text-white ring-4 ring-brand-100' : 'bg-gray-100 text-gray-400'
              }`}>
                {done ? <CheckCircle className="w-4 h-4" /> : i + 1}
              </div>
              <p className={`text-xs mt-1 font-medium hidden sm:block ${active ? 'text-brand-600' : done ? 'text-gray-600' : 'text-gray-400'}`}>
                {label}
              </p>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`w-16 sm:w-24 h-0.5 mb-4 mx-1 transition-colors ${i < current ? 'bg-brand-600' : 'bg-gray-200'}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function BookConsultation() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const { register, handleSubmit, watch, setValue, trigger, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { consent: false },
  });

  const values = watch();

  const validateStep = async () => {
    const fields: (keyof FormData)[][] = [
      ['service'],
      ['firstName', 'lastName', 'email'],
      ['preferredDate', 'preferredTime', 'format'],
      ['consent'],
    ];
    return trigger(fields[step]);
  };

  const next = async () => {
    if (await validateStep()) setStep((s) => s + 1);
  };

  const back = () => setStep((s) => s - 1);

  const onSubmit = async (data: FormData) => {
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error('Submission failed');
      router.push('/book-consultation/confirmation');
    } catch {
      setError('Something went wrong. Please try again or call us directly.');
      setSubmitting(false);
    }
  };

  const serviceLabel = SERVICES.find((s) => s.value === values.service)?.label;

  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-brand-50 py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-semibold text-brand-600 uppercase tracking-widest mb-2">Free 30-minute call</p>
          <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Book a Consultation</h1>
          <p className="text-gray-600 text-sm">
            No obligation. Just a conversation about what you need and how we can help.
          </p>
        </div>
      </section>

      {/* Wizard */}
      <section className="py-14">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <StepBar current={step} />

          <form onSubmit={handleSubmit(onSubmit)}>

            {/* ── Step 1: Service ─────────────────────────────────────────── */}
            {step === 0 && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-6">Which service are you interested in?</h2>
                <div className="space-y-4">
                  {SERVICES.map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      onClick={() => setValue('service', s.value, { shouldValidate: true })}
                      className={`w-full text-left flex items-start gap-4 p-5 rounded-xl border-2 transition-all ${
                        values.service === s.value
                          ? 'border-brand-600 bg-brand-50'
                          : 'border-gray-200 hover:border-brand-200'
                      }`}
                    >
                      <div className={`p-2 rounded-lg flex-shrink-0 ${values.service === s.value ? 'bg-brand-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                        {s.icon}
                      </div>
                      <div>
                        <p className={`font-semibold mb-0.5 ${values.service === s.value ? 'text-brand-600' : 'text-gray-900'}`}>
                          {s.label}
                        </p>
                        <p className="text-sm text-gray-600">{s.desc}</p>
                      </div>
                      {values.service === s.value && (
                        <CheckCircle className="w-5 h-5 text-brand-600 ml-auto flex-shrink-0 mt-0.5" />
                      )}
                    </button>
                  ))}
                </div>
                {errors.service && <p className="text-red-500 text-sm mt-2">{errors.service.message}</p>}
              </div>
            )}

            {/* ── Step 2: Details ─────────────────────────────────────────── */}
            {step === 1 && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-6">Tell us about yourself</h2>
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">First name <span className="text-red-500">*</span></label>
                    <input {...register('firstName')} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-600" placeholder="Jane" />
                    {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Last name <span className="text-red-500">*</span></label>
                    <input {...register('lastName')} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-600" placeholder="Smith" />
                    {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email address <span className="text-red-500">*</span></label>
                    <input {...register('email')} type="email" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-600" placeholder="jane@company.com" />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone <span className="text-gray-400">(optional)</span></label>
                    <input {...register('phone')} type="tel" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-600" placeholder="+44 7700 000000" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Company <span className="text-gray-400">(optional)</span></label>
                    <input {...register('company')} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-600" placeholder="Acme Ltd" />
                  </div>
                </div>
              </div>
            )}

            {/* ── Step 3: Schedule ────────────────────────────────────────── */}
            {step === 2 && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-6">When would you like to meet?</h2>
                <div className="space-y-6">
                  {/* Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Preferred date <span className="text-red-500">*</span></label>
                    <input
                      {...register('preferredDate')}
                      type="date"
                      min={new Date(Date.now() + 86400000).toISOString().split('T')[0]}
                      className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-600"
                    />
                    {errors.preferredDate && <p className="text-red-500 text-xs mt-1">{errors.preferredDate.message}</p>}
                  </div>

                  {/* Time */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Preferred time <span className="text-red-500">*</span></label>
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setValue('preferredTime', slot, { shouldValidate: true })}
                          className={`py-2 px-2 text-xs font-medium rounded-lg border transition-all ${
                            values.preferredTime === slot
                              ? 'border-brand-600 bg-brand-600 text-white'
                              : 'border-gray-200 text-gray-700 hover:border-brand-200'
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    {errors.preferredTime && <p className="text-red-500 text-xs mt-1">{errors.preferredTime.message}</p>}
                  </div>

                  {/* Format */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Consultation format <span className="text-red-500">*</span></label>
                    <div className="space-y-2">
                      {FORMATS.map((f) => (
                        <button
                          key={f.value}
                          type="button"
                          onClick={() => setValue('format', f.value, { shouldValidate: true })}
                          className={`w-full text-left flex items-center gap-3 p-4 rounded-xl border-2 transition-all ${
                            values.format === f.value
                              ? 'border-brand-600 bg-brand-50'
                              : 'border-gray-200 hover:border-brand-200'
                          }`}
                        >
                          <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${
                            values.format === f.value ? 'border-brand-600 bg-brand-600' : 'border-gray-300'
                          }`} />
                          <div>
                            <p className={`text-sm font-medium ${values.format === f.value ? 'text-brand-600' : 'text-gray-900'}`}>{f.label}</p>
                            <p className="text-xs text-gray-500">{f.sub}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                    {errors.format && <p className="text-red-500 text-xs mt-1">{errors.format.message}</p>}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Anything else we should know? <span className="text-gray-400">(optional)</span></label>
                    <textarea {...register('message')} rows={3} className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-brand-600 resize-none" placeholder="Tell us a little about your situation or goals..." />
                  </div>
                </div>
              </div>
            )}

            {/* ── Step 4: Review ──────────────────────────────────────────── */}
            {step === 3 && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-6">Review your booking</h2>

                <div className="bg-gray-50 rounded-2xl p-6 border border-gray-100 space-y-4 mb-6">
                  {[
                    { label: 'Service', value: serviceLabel },
                    { label: 'Name', value: `${values.firstName} ${values.lastName}` },
                    { label: 'Email', value: values.email },
                    { label: 'Phone', value: values.phone || '—' },
                    { label: 'Company', value: values.company || '—' },
                    { label: 'Date', value: values.preferredDate },
                    { label: 'Time', value: values.preferredTime },
                    { label: 'Format', value: values.format },
                    { label: 'Notes', value: values.message || '—' },
                  ].map(({ label, value }) => (
                    <div key={label} className="flex gap-4 text-sm border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                      <span className="text-gray-500 w-24 flex-shrink-0">{label}</span>
                      <span className="text-gray-900 font-medium">{value}</span>
                    </div>
                  ))}
                </div>

                {/* Consent */}
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register('consent')}
                    className="mt-0.5 h-4 w-4 rounded border-gray-300 text-brand-600 focus:ring-brand-600"
                  />
                  <span className="text-sm text-gray-600">
                    I agree to be contacted by Ritem Consulting regarding this enquiry. View our{' '}
                    <Link href="/privacy" className="text-brand-600 hover:underline">Privacy Policy</Link>.
                  </span>
                </label>
                {errors.consent && <p className="text-red-500 text-xs mt-1">{errors.consent.message}</p>}

                {error && (
                  <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-xl text-sm text-red-700">
                    {error}
                  </div>
                )}
              </div>
            )}

            {/* ── Navigation ──────────────────────────────────────────────── */}
            <div className="flex items-center justify-between mt-8">
              {step > 0 ? (
                <button type="button" onClick={back} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-800 transition-colors">
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <Link href="/" className="text-sm text-gray-500 hover:text-gray-800">Cancel</Link>
              )}

              {step < 3 ? (
                <Button type="button" onClick={next} className="bg-brand-600 hover:bg-brand-700 text-white rounded-full px-8">
                  Continue <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              ) : (
                <Button type="submit" disabled={submitting} className="bg-brand-600 hover:bg-brand-700 text-white rounded-full px-8">
                  {submitting ? 'Sending…' : 'Confirm Booking'}
                </Button>
              )}
            </div>

          </form>
        </div>
      </section>

    </div>
  );
}
