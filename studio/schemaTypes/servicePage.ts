import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'servicesPage',
    title: 'Services Page',
    type: 'document',
    fields: [
        defineField({
            name: 'heading',
            title: 'Heading',
            type: 'string',
            initialValue: 'Our Services',
        }),
        defineField({
            name: 'subHeading',
            title: 'Sub Heading',
            type: 'text',
            initialValue: 'We provide the best technology services.',
        }),
        defineField({
            name: 'services',
            title: 'Services List',
            type: 'array',
            of: [
                {
                    type: 'object',
                    fields: [
                        { name: 'title', title: 'Title', type: 'string' },
                        { name: 'description', title: 'Description', type: 'text' },
                        {
                            name: 'icon',
                            title: 'Icon',
                            type: 'string',
                            options: {
                                list: [
                                    { title: 'Web - Code', value: 'code' },
                                    { title: 'App - Mobile', value: 'mobile' },
                                    { title: 'Software - Database', value: 'database' },
                                    { title: 'AI - Robot', value: 'robot' },
                                ],
                            },
                        },
                    ],
                    preview: {
                        select: { title: 'title', subtitle: 'description' },
                    },
                },
            ],
        }),
    ],
})