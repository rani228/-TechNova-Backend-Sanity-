// sanity/schemaTypes/blog.js
import type { Rule } from 'sanity';

export default {
  name: 'blog',
  title: 'Blog',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Security', value: 'Security' },
          { title: 'Web Dev', value: 'Web Dev' },
          { title: 'Mobile', value: 'Mobile' },
          { title: 'AI/ML', value: 'AI/ML' },
          { title: 'Cloud', value: 'Cloud' },
          { title: 'Design', value: 'Design' },
          { title: 'DevOps', value: 'DevOps' },
          { title: 'TECHNOLOGY', value: 'TECHNOLOGY' },
        ],
      },
      validation: (Rule: Rule) => Rule.required(),
    },
    {
      name: 'author',
      title: 'Author Name',
      type: 'string',
      validation: (Rule: Rule) => Rule.required(),
    },
    { name: 'authorRole', title: 'Author Role', type: 'string', initialValue: 'Contributor / Expert' },
    { name: 'authorLetter', title: 'Author Letter', type: 'string' },
    { name: 'authorColor', title: 'Author Color', type: 'string', initialValue: '#2563eb' },
    { name: 'authorBio', title: 'Author Bio', type: 'text', initialValue: 'Sharing industry insights and technology analyses.' },
    { name: 'date', title: 'Date', type: 'string' },
    { name: 'readTime', title: 'Read Time', type: 'string', initialValue: '5 min read' },

    // ✅ DESCRIPTION - Card khalcha text
    {
      name: 'description',
      title: 'Description',
      type: 'text',
      validation: (Rule: Rule) => Rule.required(),
    },

    // ✅ IMAGE URL - Card cha photo + Detail page cha Hero Image
    {
      name: 'imageUrl',
      title: 'Image URL',
      type: 'url',
      validation: (Rule: Rule) => Rule.required(),
    },

    { name: 'tags', title: 'Tags', type: 'array', of: [{ type: 'string' }] },
    { name: 'likes', title: 'Likes Text', type: 'string', initialValue: '124 Likes • 1.2k Views • 18 Comments' },
    { name: 'views', title: 'Views', type: 'string', initialValue: '1.2k views' },
  ],
  preview: {
    select: { title: 'title', subtitle: 'author', media: 'imageUrl' },
  },
}