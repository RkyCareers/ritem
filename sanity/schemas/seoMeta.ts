import { defineType, defineField } from 'sanity';

// Reusable SEO object — add as a field to any page document
export default defineType({
  name: 'seoMeta',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({
      name: 'metaTitle',
      title: 'Meta Title',
      type: 'string',
      description: 'Appears in browser tab and search results. Aim for 50–60 characters.',
      validation: (R) =>
        R.max(80)
          .warning('Meta title should be under 60 characters for best search results.')
          .custom((val: string | undefined) => {
            if (!val || val.trim() === '') return 'Meta title is missing — search engines will use the page heading instead.';
            return true;
          }),
    }),
    defineField({
      name: 'metaDescription',
      title: 'Meta Description',
      type: 'text',
      rows: 3,
      description: 'Shown under the page title in search results. Aim for 140–160 characters.',
      validation: (R) =>
        R.max(200)
          .warning('Meta description should be under 160 characters.')
          .custom((val: string | undefined) => {
            if (!val || val.trim() === '') return 'Meta description is missing — search engines will auto-generate a snippet instead.';
            return true;
          }),
    }),
    defineField({
      name: 'ogImage',
      title: 'Social Share Image',
      type: 'image',
      description: 'Image shown when the page is shared on social media. Recommended: 1200×630px.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from search engines',
      type: 'boolean',
      description: 'Turn on to prevent this page from appearing in Google and other search engines.',
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: 'metaTitle', subtitle: 'metaDescription' },
    prepare({ title, subtitle }: { title?: string; subtitle?: string }) {
      return {
        title: title || '⚠️ No meta title set',
        subtitle: subtitle
          ? subtitle.length > 80 ? subtitle.slice(0, 80) + '…' : subtitle
          : '⚠️ No meta description set',
      };
    },
  },
});
