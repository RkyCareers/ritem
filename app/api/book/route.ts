import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const data = await req.json();

    const transporter = nodemailer.createTransport({
      service: 'Gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const serviceLabels: Record<string, string> = {
      'career-consultancy': 'Career Consultancy',
      'corporate-training': 'Corporate Training',
      'staff-recruitment': 'Staff Recruitment',
    };

    const formatLabel = (val: string) => serviceLabels[val] ?? val;

    // ── Internal notification to Ritem team ──────────────────────────────────
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_RECEIVER,
      subject: `New Consultation Booking — ${formatLabel(data.service)}`,
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:auto">
          <h2 style="color:#cc04ea">New Consultation Booking</h2>
          <table style="width:100%;border-collapse:collapse">
            <tr><td style="padding:8px 0;color:#666;width:160px">Service</td><td style="padding:8px 0;font-weight:600">${formatLabel(data.service)}</td></tr>
            <tr><td style="padding:8px 0;color:#666">Name</td><td style="padding:8px 0;font-weight:600">${data.firstName} ${data.lastName}</td></tr>
            <tr><td style="padding:8px 0;color:#666">Email</td><td style="padding:8px 0"><a href="mailto:${data.email}">${data.email}</a></td></tr>
            <tr><td style="padding:8px 0;color:#666">Phone</td><td style="padding:8px 0">${data.phone || '—'}</td></tr>
            <tr><td style="padding:8px 0;color:#666">Company</td><td style="padding:8px 0">${data.company || '—'}</td></tr>
            <tr><td style="padding:8px 0;color:#666">Preferred Date</td><td style="padding:8px 0">${data.preferredDate || '—'}</td></tr>
            <tr><td style="padding:8px 0;color:#666">Preferred Time</td><td style="padding:8px 0">${data.preferredTime || '—'}</td></tr>
            <tr><td style="padding:8px 0;color:#666">Format</td><td style="padding:8px 0">${data.format || '—'}</td></tr>
            <tr><td style="padding:8px 0;color:#666;vertical-align:top">Message</td><td style="padding:8px 0">${data.message || '—'}</td></tr>
          </table>
        </div>
      `,
    });

    // ── Auto-acknowledgement to the client ───────────────────────────────────
    await transporter.sendMail({
      from: `Ritem Consulting <${process.env.EMAIL_USER}>`,
      to: data.email,
      subject: 'We\'ve received your consultation request — Ritem Consulting',
      html: `
        <div style="font-family:sans-serif;max-width:600px;margin:auto;color:#333">
          <div style="background:#cc04ea;padding:32px 40px;border-radius:12px 12px 0 0">
            <h1 style="color:#fff;margin:0;font-size:24px">Thank you, ${data.firstName}!</h1>
          </div>
          <div style="background:#f9f9f9;padding:32px 40px;border-radius:0 0 12px 12px">
            <p style="margin:0 0 16px">We've received your consultation request and a member of our team will be in touch within <strong>1 business day</strong> to confirm your booking.</p>
            <h3 style="color:#cc04ea;margin:0 0 12px">Your booking summary</h3>
            <table style="width:100%;border-collapse:collapse">
              <tr><td style="padding:6px 0;color:#666;width:140px">Service</td><td style="padding:6px 0;font-weight:600">${formatLabel(data.service)}</td></tr>
              <tr><td style="padding:6px 0;color:#666">Preferred date</td><td style="padding:6px 0">${data.preferredDate || '—'}</td></tr>
              <tr><td style="padding:6px 0;color:#666">Preferred time</td><td style="padding:6px 0">${data.preferredTime || '—'}</td></tr>
              <tr><td style="padding:6px 0;color:#666">Format</td><td style="padding:6px 0">${data.format || '—'}</td></tr>
            </table>
            <p style="margin:24px 0 0;font-size:14px;color:#999">If you have any questions in the meantime, email us at <a href="mailto:hello@ritemconsulting.com" style="color:#cc04ea">hello@ritemconsulting.com</a> or call <a href="tel:+442079460123" style="color:#cc04ea">+44 20 7946 0123</a>.</p>
          </div>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Booking email error:', error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
