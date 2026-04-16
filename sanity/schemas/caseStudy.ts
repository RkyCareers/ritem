import { defineField, defineType } from "sanity";

export default defineType({
  name: "caseStudy",
  title: "Case Study",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: { source: "title" },
      validation: (R) => R.required(),
    }),
    defineField({ name: "client", title: "Client Name", type: "string" }),
    defineField({ name: "industry", title: "Industry", type: "string" }),
    defineField({
      name: "service",
      title: "Service",
      type: "string",
      options: {
        list: [
          { title: "Career Consultancy", value: "career-consultancy" },
          { title: "Corporate Training", value: "corporate-training" },
          { title: "Staff Recruitment", value: "staff-recruitment" },
        ],
      },
    }),
    defineField({
      name: "coverImage",
      title: "Cover Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt Text",
          type: "string",
          description:
            "Describe the image for accessibility and search previews.",
          validation: (R) =>
            R.required().warning(
              "Add a descriptive alt text for better accessibility.",
            ),
        }),
      ],
    }),
    defineField({ name: "summary", title: "Summary", type: "text", rows: 3 }),
    defineField({
      name: "challenge",
      title: "The Challenge",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "solution",
      title: "Our Solution",
      type: "text",
      rows: 4,
    }),
    defineField({
      name: "results",
      title: "Results",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "metric", title: "Metric", type: "string" }),
            defineField({ name: "value", title: "Value", type: "string" }),
          ],
        },
      ],
    }),
    defineField({
      name: "testimonial",
      title: "Client Testimonial",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "testimonialAuthor",
      title: "Testimonial Author",
      type: "string",
    }),
    defineField({
      name: "testimonialRole",
      title: "Testimonial Author Role",
      type: "string",
    }),
    defineField({ name: "seo", title: "SEO", type: "seoMeta" }),
    defineField({
      name: "publishedAt",
      title: "Published At",
      type: "datetime",
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "client", media: "coverImage" },
  },
});
