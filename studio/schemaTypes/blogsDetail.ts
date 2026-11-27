import type { Rule } from 'sanity';

// sanity/schemaTypes/comment.js - For BlogDetail.jsx - Comments
export default {
  name: 'blogsdetails',
  title: 'Blogs Details',
  type: 'document',
  fields: [
    {
      name: 'slug',
      title: 'Blog Slug',
      type: 'string',
      validation: (Rule: Rule) => Rule.required(),
      // Which blog? e.g. cybersecurity-trends-businesses-must-follow
      // This connects Blog + Comment
    },
    {
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (Rule: Rule) =>
        Rule.required()
          .min(3)
          .regex(/^[A-Za-z ]+$/, 'Name should contain only letters (A-Z)'),
      // e.g. Rani Choramale - Numbers not allowed
    },
    {
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (Rule: Rule) =>
        Rule.required()
          .regex(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, 'Email must contain @ - e.g. rani@gmail.com'),
    },
    {
      name: 'text',
      title: 'Message',
      type: 'text',
      validation: (Rule: Rule) =>
        Rule.required()
          .min(10)
          .regex(/[A-Za-z]/, 'Message must contain a letter (A-Z)!')
          .regex(/\d/, 'Message must contain a number (0-9)! e.g. Hello 123'),
    },
    {
      name: 'parentId',
      title: 'Parent ID - For Reply',
      type: 'string',
      description: 'Empty = Main Comment, Filled = Reply',
    },
    { name: 'replyToName', title: 'Reply To Name', type: 'string' },
    { name: 'date', title: 'Date', type: 'string' },
    { name: 'time', title: 'Time', type: 'string' },
    { name: 'letter', title: 'Letter - First Letter of Name', type: 'string' },
    // e.g. R for Rani
  ],
  preview: {
    select: { title: 'name', subtitle: 'text' },
  },
};