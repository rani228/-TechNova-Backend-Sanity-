// File: studio/schemas/job.ts
// Kiwa: sanity/schemas/job.ts - tujha folder jithe asel tithe

export default {
  name: "job",
  title: "Job",
  type: "document",
  fields: [
    { name: "title", title: "Job Title", type: "string" },
    {
      name: "slug",
      title: "Slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule: any) => Rule.required(),
    },
    { name: "category", title: "Category", type: "string", initialValue: "IT DEVELOPMENT" },
    { name: "department", title: "Department", type: "string" },
    { name: "location", title: "Location", type: "string", initialValue: "Pune, Maharashtra" },
    { name: "type", title: "Job Type", type: "string", initialValue: "Full Time" },
    { name: "level", title: "Level", type: "string", initialValue: "Entry Level" },
    { name: "experience", title: "Experience", type: "string", initialValue: "Fresher to 2+ Years" },
    { name: "salary", title: "Salary", type: "string", initialValue: "Competitive • As per skills" },
    { name: "vacancy", title: "Vacancy", type: "string", initialValue: "2" },
    { name: "deadline", title: "Apply Before / Deadline", type: "date" },
    { name: "description", title: "Description", type: "text" },
    {
      name: "responsibilities",
      title: "Responsibilities - What You Will Do",
      type: "array",
      of: [{ type: "string" }],
    },
    {
      name: "requirements",
      title: "Requirements - Who We Are Looking For",
      type: "array",
      of: [{ type: "string" }],
    },
  ],
  preview: {
    select: { title: "title", subtitle: "category" },
    prepare({ title, subtitle }: { title?: string; subtitle?: string }) {
      return { title: title || "New Job", subtitle: subtitle || "Job" };
    },
  },
};