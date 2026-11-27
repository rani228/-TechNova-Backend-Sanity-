// schemas/servicesPage.js

import { defineField, defineType, type Rule } from 'sanity'

export default {
  name: 'servicesPage',
  title: 'Services Page',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Page Title',
      type: 'string',
      initialValue: 'Services Page',
    },
    {
      name: 'topBanner',
      title: 'Top Banner',
      type: 'object',
      fields: [
        {
          name: 'image',
          title: 'Banner Image',
          type: 'image',
          options: { hotspot: true },
        },
        {
          name: 'description',
          title: 'Banner Description',
          type: 'text',
          rows: 3,
        },
      ],
    },
    {
      name: 'services',
      title: 'Services List (8)',
      type: 'array',
      of: [
        {
          type: 'object',
          name: 'serviceItem',
          title: 'Service',
          fields: [
            {
              name: 'title',
              title: 'Service Title',
              type: 'string',
              validation: (Rule: Rule) => Rule.required(),
            },
            {
              name: 'category',
              title: 'Category',
              type: 'string',
              description: 'Ex: TECHNOLOGY, WEB, MOBILE, AI, SEO, DESIGN, HOSTING, CLOUD & AI, E-COMMERCE',
            },
            {
              name: 'description',
              title: 'Card Description - Chota',
              type: 'text',
              rows: 3,
              description: 'Card var disnar - 1-2 line',
            },
            // ===== NAVIN FORM - ATA CHA POPUP SATHI =====
            {
              name: 'details',
              title: 'Popup Details - Motha Description',
              type: 'text',
              rows: 5,
              description: 'Card click kelyavar popup madhe disnar - full details',
            },
            {
              name: 'features',
              title: 'Popup Features - 4 Points',
              type: 'array',
              description: 'Popup madhe 4 box disnar - Ex: Expert Team, Quality Assured...',
              of: [{ type: 'string' }],
              validation: (Rule: Rule) => Rule.max(4),
            },
            {
              name: 'image',
              title: 'Service Image',
              type: 'image',
              options: { hotspot: true },
            },
          ],
          preview: {
            select: { title: 'title', subtitle: 'category', media: 'image' },
          },
        },
      ],
    },
  ],
  preview: {
    select: { title: 'title' },
  },
}