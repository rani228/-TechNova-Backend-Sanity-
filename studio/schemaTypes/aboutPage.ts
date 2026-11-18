import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'aboutPage',
  title: 'About Page',
  type: 'document',
  fields: [
    defineField({
      name: 'heading',
      title: 'Heading',
      type: 'string',
      initialValue: 'About Our Company',
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      initialValue: 'TechNova IT Solutions is a technology company focused on delivering innovative digital solutions.',
    }),
    defineField({
      name: 'cards',
      title: 'Mission / Vision / Goal Cards',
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