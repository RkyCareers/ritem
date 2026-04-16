import type { Metadata } from 'next';
import { client, queries } from '@/lib/sanity';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch(queries.careerConsultancy);
  return buildMetadata(data?.seo, {
    title: 'Career Consultancy',
    description: 'Professional career coaching, CV rewriting, interview preparation, and job search strategy. Packages from £395. Book a free 30-minute discovery call today.',
    url: '/services/career-consultancy',
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
