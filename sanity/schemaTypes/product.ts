import { defineField, defineType } from "sanity";

export default defineType({
  name: "product",
  title: "Product",
  type: "document",

  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: Rule => Rule.required(),
    }),

    defineField({
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        isUnique: async () => true,
      },
    }),

    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: [{ type: "category" }],
    }),

    defineField({
      name: "engineModel",
      title: "Engine Model",
      type: "reference",
      to: [{ type: "engineModel" }],
    }),

    defineField({
      name: "partType",
      title: "Part Type",
      type: "reference",
      to: [{ type: "partType" }],
    }),

    defineField({
      name: "machineryType",
      title: "Machinery Type",
      type: "reference",
      to: [{ type: "machineryType" }],
    }),

    defineField({
      name: "machineryBrand",
      title: "Machinery Brand",
      type: "reference",
      to: [{ type: "machineryBrand" }],
    }),

    defineField({
      name: "machineryModel",
      title: "Machinery Model",
      type: "reference",
      to: [{ type: "machineryModel" }],
    }),

    defineField({
      name: "condition",
      title: "Condition",
      type: "string",
      options: {
        list: [
          { title: "Genuine", value: "genuine" },
          { title: "Reconditioned", value: "reconditioned" },
          { title: "Genuine & Reconditioned", value: "genuine & reconditioned" },
        ],
      },
    }),

    defineField({
      name: "shortDescription",
      title: "Short Description",
      type: "text",
    }),

    defineField({
      name: "description",
      title: "Description",
      type: "array",
      of: [{ type: "block" }],
    }),

    defineField({
      name: "image",
      title: "Image",
      type: "image",
    }),

    defineField({
      name: "directAnswer",
      title: "Direct Answer",
      description:
        "Optional. 40–60 words shown at the top of the page. Leave empty to generate it from the product details.",
      type: "text",
      rows: 4,
      validation: Rule => Rule.max(500),
    }),

    defineField({
      name: "partNumbers",
      title: "Part Numbers",
      description: "Maker's part numbers, exactly as printed. Only add verified numbers.",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
      validation: Rule => Rule.unique(),
    }),

    defineField({
      name: "dimensions",
      title: "Dimensions",
      description: 'For example "Bore 220 mm, height 285 mm".',
      type: "string",
    }),

    defineField({
      name: "weightKg",
      title: "Weight (kg)",
      type: "number",
      validation: Rule => Rule.positive(),
    }),

    defineField({
      name: "material",
      title: "Material",
      type: "string",
    }),

    defineField({
      name: "stockStatus",
      title: "Stock Status",
      type: "string",
      options: {
        list: [
          { title: "In stock", value: "in-stock" },
          { title: "Available on request", value: "on-request" },
          { title: "Made to order", value: "made-to-order" },
        ],
      },
    }),

    defineField({
      name: "leadTime",
      title: "Lead Time",
      description: 'For example "3–5 working days".',
      type: "string",
    }),

    defineField({
      name: "compatibility",
      title: "Also Compatible With",
      description: "Other engines or equipment this part is confirmed to fit.",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "equipment",
              title: "Engine / Equipment",
              type: "string",
              validation: Rule => Rule.required(),
            }),
            defineField({ name: "note", title: "Note", type: "string" }),
          ],
        },
      ],
    }),

    defineField({
      name: "maintenance",
      title: "Service Intervals",
      description: "Only add intervals taken from the maker's manual.",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "task",
              title: "Task",
              type: "string",
              validation: Rule => Rule.required(),
            }),
            defineField({
              name: "interval",
              title: "Interval",
              type: "string",
              validation: Rule => Rule.required(),
            }),
            defineField({ name: "source", title: "Source", type: "string" }),
          ],
        },
      ],
    }),

    defineField({
      name: "faqs",
      title: "Extra FAQs",
      description: "Shown before the questions the page generates.",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "question",
              title: "Question",
              type: "string",
              validation: Rule => Rule.required(),
            }),
            defineField({
              name: "answer",
              title: "Answer",
              type: "text",
              validation: Rule => Rule.required(),
            }),
          ],
        },
      ],
    }),
  ],
});
