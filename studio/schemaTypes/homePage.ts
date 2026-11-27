import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'homePage',
  title: 'Home Page',
  type: 'document',

  // Varati Tab banvayla - Hero | About | Services | Why Choose | Technologies | CTA
  groups: [
    { name: 'hero', title: '1. Hero Section' },
    { name: 'about', title: '2. About Section' },
    { name: 'services', title: '3. Services Section' },
    { name: 'why', title: '4. Why Choose Section' },
    { name: 'tech', title: '5. Technologies Section' },
    { name: 'cta', title: '6. CTA Section' },
  ],

  preview: {
    select: { title: 'heroSubHeading', subtitle: 'heroDescription' },
  },

  fields: [
    // ============ 1. HERO ============
    defineField({ name: 'heroHeading', title: 'Hero Heading - Line 1', group: 'hero', type: 'string', initialValue: 'Building Digital Solutions' }),
    defineField({ name: 'heroSubHeading', title: 'Hero Sub Heading', group: 'hero', type: 'string', initialValue: 'Innovative Technology for Your Business' }),
    defineField({ name: 'heroDescription', title: 'Hero Description', group: 'hero', type: 'text', rows: 3, initialValue: 'We provide professional web development, software development and digital solutions to grow your business.' }),
    defineField({ name: 'heroButtonText', title: 'Hero Button Text', group: 'hero', type: 'string', initialValue: 'Explore Services' }),
    defineField({ name: 'heroBottomText', title: 'Hero Bottom Text', group: 'hero', type: 'string', initialValue: 'Technology that moves your business forward' }),

    // ============ 2. ABOUT ============
    defineField({ name: 'aboutHeading', title: 'About Heading', group: 'about', type: 'string', initialValue: 'About Us' }),
    defineField({ name: 'aboutDescription1', title: 'About Description - Para 1', group: 'about', type: 'text', rows: 3, initialValue: 'TechNova IT Solutions is a technology-driven company dedicated to delivering innovative website and software development solutions. We help businesses grow by providing modern, reliable and user-friendly digital experiences.' }),
    defineField({ name: 'aboutDescription2', title: 'About Description - Para 2', group: 'about', type: 'text', rows: 3, initialValue: 'Our experienced team focuses on creativity, quality and technology. We believe in building strong client relationships and delivering effective digital solutions that support business growth.' }),
    defineField({
      name: 'aboutServices',
      title: 'About - Orbit Services (6 Items)',
      group: 'about',
      type: 'array',
      of: [{ type: 'object', fields: [
        { name: 'title', title: 'Title - CAPITAL madhe liha', type: 'string' },
      ], preview: { select: { title: 'title' } } }],
      initialValue: [
        { title: 'WEB DEVELOPMENT' },
        { title: 'SOFTWARE DEVELOPMENT' },
        { title: 'MOBILE APP DEVELOPMENT' },
        { title: 'CLOUD STORAGE SUPPORT' },
        { title: 'WEBSITE DESIGNING' },
        { title: 'WEB HOSTING' },
      ],
    }),

    // ============ 3. SERVICES ============
    defineField({ name: 'servicesDescription', title: 'Services Section Description', group: 'services', type: 'text', rows: 2, initialValue: 'We provide innovative technology solutions to help your business grow and succeed.' }),
    defineField({
      name: 'services',
      title: 'Our Services - 6 Cards',
      group: 'services',
      type: 'array',
      of: [{ type: 'object', fields: [
        { name: 'title', title: 'Title', type: 'string' },
        { name: 'description', title: 'Description', type: 'text', rows: 3 },
        { name: 'color', title: 'Card Color', type: 'string', options: { list: ['yellow','pink','teal','darkblue','purple','green'], layout: 'dropdown' } },
      ], preview: { select: { title: 'title', subtitle: 'description' } } }],
      initialValue: [
        { title: 'Web Development', description: 'We build modern, responsive and user-friendly websites for your business.', color: 'yellow' },
        { title: 'Software Development', description: 'Custom software solutions designed to improve business productivity.', color: 'pink' },
        { title: 'Mobile App Development', description: 'Powerful mobile applications for Android and iOS platforms.', color: 'teal' },
        { title: 'AI & Automation', description: 'Smart AI-powered solutions to automate business workflows.', color: 'darkblue' },
        { title: 'Search Engine Optimization', description: 'Increase organic visibility, quality traffic & sales of your online business. Contact Today.', color: 'purple' },
        { title: 'Web Hosting', description: 'At TechNova, we provide fast, secure and reliable web hosting with 99.9% uptime, free SSL, daily backups and 24/7 support. Your website stays always online, safe and super fast.', color: 'green' },
      ],
    }),

    // ============ 4. WHY CHOOSE ============
    defineField({ name: 'whyChooseHeading', title: 'Why Choose Heading', group: 'why', type: 'string', initialValue: 'Why Choose TechNova' }),
    defineField({ name: 'whyChooseDescription', title: 'Why Choose Description', group: 'why', type: 'text', rows: 2, initialValue: 'We combine technology, creativity and expertise to deliver the best solutions for your business.' }),
    defineField({
      name: 'features',
      title: 'Why Choose - Features / Cards (3 Items)',
      group: 'why',
      type: 'array',
      of: [{ type: 'object', fields: [
        { name: 'title', title: 'Title', type: 'string' },
        { name: 'description', title: 'Description', type: 'text', rows: 3 },
      ], preview: { select: { title: 'title', subtitle: 'description' } } }],
      initialValue: [
        { title: 'Expert Team', description: 'Experienced developers delivering high-quality, reliable solutions for your business.' },
        { title: '24/7 Support', description: 'We provide continuous support to keep your business running smoothly without interruption.' },
        { title: 'Client Focused', description: 'We build strong client relationships and deliver solutions that support business growth.' },
      ],
    }),

    // ============ 5. TECHNOLOGIES ============
    defineField({ name: 'technologiesDescription', title: 'Technologies Description', group: 'tech', type: 'text', rows: 2, initialValue: 'We use modern technologies to create reliable, scalable and powerful digital solutions.' }),
    defineField({
      name: 'technologies',
      title: 'Technologies - 8 Cards',
      group: 'tech',
      type: 'array',
      of: [{ type: 'object', fields: [
        { name: 'name', title: 'Technology Name', type: 'string' },
        { name: 'description', title: 'Description', type: 'text', rows: 2 },
        { name: 'category', title: 'Category', type: 'string', options: { list: ['Frontend','Backend','Programming','Database','Cloud'], layout: 'dropdown' } },
      ], preview: { select: { title: 'name', subtitle: 'category' } } }],
      initialValue: [
        { name: 'React.js', description: 'Building interactive and dynamic user interfaces.', category: 'Frontend' },
        { name: 'JavaScript', description: 'Creating interactive and powerful web applications.', category: 'Programming' },
        { name: 'Node.js', description: 'Developing fast and scalable backend applications.', category: 'Backend' },
        { name: 'MongoDB', description: 'Managing flexible and scalable database solutions.', category: 'Database' },
        { name: 'HTML5', description: 'Structuring modern and accessible web pages.', category: 'Frontend' },
        { name: 'CSS3', description: 'Designing attractive and responsive user interfaces.', category: 'Frontend' },
        { name: 'Python', description: 'Building automation tools and smart applications.', category: 'Programming' },
        { name: 'AWS', description: 'Deploying and managing scalable cloud infrastructure.', category: 'Cloud' },
      ],
    }),

    // ============ 6. CTA ============
    defineField({ name: 'ctaTitle', title: 'CTA Title', group: 'cta', type: 'string', initialValue: 'Ready to Transform Your Business?' }),
    defineField({ name: 'ctaDescription', title: 'CTA Description', group: 'cta', type: 'text', rows: 2, initialValue: "Have an idea or project in mind? Let's work together to create something amazing." }),
  ],
})