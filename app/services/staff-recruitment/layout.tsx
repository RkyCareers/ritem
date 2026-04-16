import type { Metadata } from 'next';
import { client, queries } from '@/lib/sanity';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const data = await client.fetch(queries.staffRecruitment);
  return buildMetadata(data?.seo, {
    title: 'Staff Recruitment',
    description: 'End-to-end staff recruitment for permanent, contract, and interim roles across London and the UK. 98% placement success rate. 90-day guarantee.',
    url: '/services/staff-recruitment',
  });
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
