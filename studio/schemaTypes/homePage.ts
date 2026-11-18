import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',
  fields: [
    // --- HERO SECTION ---
    defineField({
      name: 'heroHeading',
      title: 'Hero Heading',
      type: 'string',
      initialValue: 'Welcome to TechNova IT Solutions',
    }),
    defineField({
      name: 'heroSubHeading',
      title: 'Hero Sub Heading',
      type: 'string',
      initialValue: 'Innovative Technology for Your Business',
    }),
    defineField({
      name: 'heroDescription',
      title: 'Hero Description',
      type: 'text',
      initialValue: 'We provide professional web development, software development and digital solutions to grow your business.',
    }),
    defineField({
      name: 'heroButtonText',
      title: 'Hero Button Text',
      type: 'string',
      initialValue: 'Explore Services',
    }),

  
    defineField({
      name: 'whyChooseHeading',
      title: 'Why Choose Us Heading',
      type: 'string',
      initialValue: 'Why Choose Us?',
    }),
    defineField({
      name: 'features',
      title: 'Features / Cards',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            { name: 'title', title: 'Title', type: 'string' },
            { name: 'description', title: 'Description', type: 'text' },
          ],
          preview: {
            select: { title: 'title', subtitle: 'description' },
          },
        },
      ],
    }),
  ],
})