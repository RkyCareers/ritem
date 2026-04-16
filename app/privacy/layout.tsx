import type { Metadata } from 'next';
import { client, queries } from '@/lib/sanity';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch(queries.privacyPolicy);
  return buildMetadata(data?.seo, {
    title: 'Privacy Policy',
    description: "Ritem Consulting's Privacy Policy. How we collect, use, and protect your personal data in compliance with UK GDPR.",
    url: '/privacy',
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
