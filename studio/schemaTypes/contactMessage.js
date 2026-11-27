// sanity/schemas/contactMessage.js - Contact.jsx + Footer.jsx - Donhi Sathi
import { defineField, defineType } from "sanity";

export default defineType({
  name: "contactMessage",
  title: "Contact Message",
  type: "document",
  icon: () => "📩",
  fields: [
    defineField({
      name: "name",
      title: "Your Name",
      type: "string",
      validation: (Rule) => Rule.required().min(3).error("Full Name pahije"),
    }),
    defineField({
      name: "company",
      title: "Company",
      description: "Student la Optional - New Project la Required",
      type: "string",
    }),
    // ✅ Contact.jsx madhe - mobile
    defineField({
      name: "mobile",
      title: "Mobile / Phone Number",
      type: "string",
      validation: (Rule) =>
        Rule.required()
          .regex(/^[6-9][0-9]{9}$/)
          .error("10 digit mobile pahije - Ex: 9021844023"),
    }),
    // ✅ Footer.jsx madhe - phone - Donhi sathi thevla
    defineField({
      name: "phone",
      title: "Phone (Footer Form)",
      type: "string",
      hidden: true, // Studio madhe double disu naye mhanun hide
    }),
    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
      validation: (Rule) => Rule.required().email().error("Valid email taka"),
    }),
    defineField({
      name: "inquiryType",
      title: "Inquiry Type",
      type: "string",
      options: {
        list: [
          { title: "New Project / Customer", value: "New Project" },
          { title: "Student Inquiry", value: "Student Inquiry" },
          { title: "Job Inquiry", value: "Job Inquiry" },
          { title: "Support", value: "Support" },
          { title: "Other", value: "Other" },
        ],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "service",
      title: "Service Required",
      type: "string",
      options: {
        list: [
          "Software Development",
          "Website Development",
          "Web Development",
          "App Development",
          "AI Solutions",
          "Search Engine Optimization",
          "UI/UX Design",
          "Web Hosting",
          "Cloud & AI Solutions",
          "E-Commerce Development",
        ],
        layout: "dropdown",
      },
      validation: (Rule) => Rule.required(),
    }),
    // ✅ Contact.jsx madhe subject ahe - Footer madhe nahi
  
    defineField({
      name: "message",
      title: "Message",
      type: "text",
      rows: 4,
      validation: (Rule) => Rule.required().min(10).error("Message kiman 10 characters pahije"),
    }),
    
   
    defineField({
      name: "submittedAt",
      title: "Submitted At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],

  preview: {
    select: { title: "name", subtitle: "inquiryType", description: "message", source: "source" },
    prepare({ title, subtitle, description, source }) {
      return {
        title: title || "No Name",
        subtitle: `${subtitle || ""} | ${source || ""} | ${description?.slice(0, 40) || ""}`,
        media: () => "📩",
      };
    },
  },

  orderings: [
    { title: "Newest First", name: "createdDesc", by: [{ field: "_createdAt", direction: "desc" }] },
  ],
});