import type { Metadata } from 'next';
import { client, queries } from '@/lib/sanity';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const settings = await client.fetch(queries.siteSettings);
  return buildMetadata(settings?.bookConsultationSeo, {
    title: 'Book a Consultation',
    description:
      "Book a free 30-minute consultation with a Ritem Consulting expert. Choose your service, pick a time, and let's talk.",
    url: '/book-consultation',
    noIndex: true,
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
