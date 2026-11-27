import { defineField, defineType } from "sanity";

export default defineType({
  name: "aboutPage",
  title: "About Page",
  type: "document",

  fields: [
    // 0 - TOP BANNER
    defineField({
      name: "topBanner",
      title: "0 - Top Banner",
      type: "object",
      fields: [
        defineField({ name: "tag", title: "Tag - WHO WE ARE", type: "string", initialValue: "WHO WE ARE" }),
        defineField({ name: "title", title: "Title - About Us.", type: "string", initialValue: "About Us." }),
        defineField({ name: "description", title: "Description", type: "text" }),
        defineField({ name: "image", title: "Top Banner Image", type: "image", options: { hotspot: true } }),
      ],
    }),

    // 2 - THE COMPANY
    defineField({
      name: "company",
      title: "2 - The Company",
      type: "object",
      fields: [
        defineField({ name: "tag", title: "Tag", type: "string", initialValue: "THE COMPANY" }),
        defineField({ name: "heading", title: "Heading", type: "text" }),
        defineField({ name: "description", title: "Description", type: "text" }),
        defineField({ name: "image", title: "Building Image", type: "image", options: { hotspot: true } }),
        defineField({ name: "rightText", title: "Right Side Text", type: "text" }),
        defineField({
          name: "stats",
          title: "Stats - 50+ Projects",
          type: "array",
          of: [{ type: "object", fields: [
            defineField({ name: "value", title: "Value - 50+", type: "string" }),
            defineField({ name: "label", title: "Label - Projects", type: "string" }),
          ]}],
        }),
        defineField({
          name: "services",
          title: "Services List",
          type: "array",
          of: [{ type: "string" }],
        }),
      ],
    }),

    // 3 - HOW DOES IT WORK
    defineField({
      name: "howItWorks",
      title: "3 - How Does It Work?",
      type: "object",
      fields: [
        defineField({ name: "heading", title: "Heading", type: "string" }),
        defineField({ name: "description", title: "Description", type: "text" }),
        defineField({
          name: "phases",
          title: "3 Phases",
          type: "array",
          of: [{ type: "object", fields: [
            defineField({ name: "num", title: "Number - 01", type: "string" }),
            defineField({ name: "title", title: "Title", type: "string" }),
            defineField({ name: "desc", title: "Description", type: "text" }),
            defineField({ name: "image", title: "Photo", type: "image", options: { hotspot: true } }),
          ]}],
        }),
      ],
    }),

    // 4 - EMPOWERING
    defineField({
      name: "empowering",
      title: "4 - Empowering Businesses",
      type: "array",
      of: [{ type: "object", fields: [
        defineField({ name: "tag", title: "Tag - GROWTH", type: "string" }),
        defineField({ name: "title", title: "Title", type: "string" }),
        defineField({ name: "desc", title: "Description", type: "text" }),
      ]}],
    }),

    // 5 - OUR FOUNDATION - MISSION / VISION / VALUES
    defineField({
      name: "foundation",
      title: "5 - Our Foundation",
      type: "array",
      of: [{ type: "object", fields: [
        defineField({ name: "title", title: "Title - Our Mission", type: "string" }),
        defineField({ name: "desc", title: "Description", type: "text" }),
        defineField({ name: "color", title: "Color - blue / dark / white", type: "string" }),
      ]}],
    }),

    // 6 - WHY CHOOSE US
    defineField({
      name: "whyChoose",
      title: "6 - Why Choose Us",
      type: "array",
      of: [{ type: "object", fields: [
        defineField({ name: "title", title: "Title", type: "string" }),
        defineField({ name: "desc", title: "Description", type: "text" }),
      ]}],
    }),

    // 7 - OUR JOURNEY
    defineField({
      name: "journey",
      title: "7 - Our Journey",
      type: "array",
      of: [{ type: "object", fields: [
        defineField({ name: "year", title: "Year - 2020", type: "string" }),
        defineField({ name: "title", title: "Title - Founded", type: "string" }),
        defineField({ name: "desc", title: "Description", type: "text" }),
      ]}],
    }),

    // OLD - CARDS - TUMCHA CODE SATHI
    defineField({
      name: "cards",
      title: "Cards - Old",
      type: "array",
      of: [{ type: "object", fields: [
        defineField({ name: "title", title: "Title", type: "string" }),
        defineField({ name: "description", title: "Description", type: "text" }),
      ]}],
    }),
  ],

  preview: {
    select: { title: "company.heading", media: "topBanner.image" },
    prepare({ title }) {
      return { title: title || "About Page" };
    },
  },
});