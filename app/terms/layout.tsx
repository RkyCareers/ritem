import type { Metadata } from 'next';
import { client, queries } from '@/lib/sanity';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch(queries.termsOfService);
  return buildMetadata(data?.seo, {
    title: 'Terms of Service',
    description: "Ritem Consulting's Terms of Service. Governing law, payment terms, cancellation policy, and intellectual property rights.",
    url: '/terms',
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
