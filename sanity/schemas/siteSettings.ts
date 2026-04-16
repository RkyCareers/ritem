import { defineType, defineField } from 'sanity';

// Singleton — holds SEO for pages that don't have their own Sanity document
export default defineType({
  name: 'siteSettings',
  title: 'Site Settings & Page SEO',
  type: 'document',
  groups: [
    { name: 'home', title: 'Home' },
    { name: 'services', title: 'Services' },
    { name: 'insights', title: 'Insights' },
    { name: 'caseStudies', title: 'Case Studies' },
    { name: 'bookConsultation', title: 'Book Consultation' },
  ],
  fields: [
    defineField({ name: 'homeSeo', title: 'Home Page SEO', type: 'seoMeta', group: 'home' }),
    defineField({ name: 'servicesSeo', title: 'Services Page SEO', type: 'seoMeta', group: 'services' }),
    defineField({ name: 'insightsSeo', title: 'Insights Page SEO', type: 'seoMeta', group: 'insights' }),
    defineField({ name: 'caseStudiesSeo', title: 'Case Studies Page SEO', type: 'seoMeta', group: 'caseStudies' }),
    defineField({ name: 'bookConsultationSeo', title: 'Book Consultation Page SEO', type: 'seoMeta', group: 'bookConsultation' }),
  ],
  preview: {
    prepare: () => ({ title: 'Site Settings & Page SEO' }),
  },
});
