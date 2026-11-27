// schemas/contactPage.js
export default {
  name: 'contactPage',
  title: 'Contact Page',
  type: 'document',
  fields: [
    { name: 'title', title: 'Page Title', type: 'string', initialValue: 'Contact Page' },
    {
      name: 'topBanner', title: 'Top Banner', type: 'object',
      fields: [
        { name: 'image', title: 'Banner Image', type: 'image', options: { hotspot: true } },
        { name: 'heading', title: 'Banner Heading', type: 'string', initialValue: "Let's Build Something Great." },
        { name: 'description', title: 'Banner Description', type: 'text', rows: 3, initialValue: "Have a project in mind? We're here to turn your ideas into reality." },
      ],
    },
    { name: 'heading', title: 'Get In Touch Heading', type: 'string', initialValue: 'Get in touch' },
    { name: 'intro', title: 'Get In Touch Description', type: 'text', rows: 3, initialValue: 'Seeking a quick contact? Send us a message or reach out directly. Our team is ready to help.' },
    {
      name: 'stats', title: 'Stats (4)', type: 'array',
      of: [{
        type: 'object',
        fields: [
          { name: 'value', title: 'Value - Ex: 500+', type: 'string' },
          { name: 'label', title: 'Label - Ex: Happy Clients', type: 'string' },
        ],
        preview: { select: { title: 'value', subtitle: 'label' } },
      }],
    },
    { name: 'address', title: 'Head Office Address', type: 'text', rows: 3, initialValue: 'SNO 48/2, Plot No 27, Shivaji Chowk, Near New Bhaji Market, Vadgaon Sheri, Pune - 411014' },
    { name: 'email', title: 'Email', type: 'string', initialValue: 'contact@technova.com' },
    { name: 'phone', title: 'Phone Display', type: 'string', initialValue: '+91 90218 44023' },
    { name: 'phoneLink', title: 'Phone Link', type: 'string', initialValue: '+919021844023' },
  
    { name: 'mapUrl', title: 'Map Embed URL', type: 'url' },
    { name: 'mapLink', title: 'Get Directions Link', type: 'url' },

    // ===== ✅ FORM =====
    {
      name: 'form', title: 'Contact Form', type: 'object',
      fields: [
        { name: 'heading', title: 'Form Heading', type: 'string', initialValue: 'Send us a message' },
        { name: 'description', title: 'Form Description', type: 'text', rows: 2, initialValue: "Tell us a little about what you're looking for. We'll get back to you shortly." },

        // ===== ✅ NAVIN ADD KELA - NAME / EMAIL / PHONE =====
        { name: 'nameLabel', title: 'Name - Label', type: 'string', initialValue: 'Name *' },
        { name: 'namePlaceholder', title: 'Name - Placeholder', type: 'string', initialValue: 'Your name' },
        { name: 'emailLabel', title: 'Email - Label', type: 'string', initialValue: 'Email *' },
        { name: 'emailPlaceholder', title: 'Email - Placeholder', type: 'string', initialValue: 'you@company.com' },
        { name: 'phoneLabel', title: 'Phone - Label', type: 'string', initialValue: 'Phone *' },
        { name: 'phonePlaceholder', title: 'Phone - Placeholder', type: 'string', initialValue: '10-digit number' },
        { name: 'phoneHint', title: 'Phone - Hint Text', type: 'string', initialValue: 'Enter 10-digit mobile number' },

        {
          name: 'inquiryTypes', title: 'Inquiry Type Options', type: 'array',
          of: [{ type: 'string' }],
          initialValue: ['New Project', 'Student Inquiry', 'Job Inquiry', 'Support', 'Other'],
        },
        {
          name: 'services', title: 'Service Required Options', type: 'array',
          of: [{ type: 'string' }],
          initialValue: ['Software Development', 'Web Development', 'App Development', 'AI Solutions', 'Search Engine Optimization', 'UI/UX Design', 'Web Hosting', 'Cloud & AI Solutions', 'E-Commerce Development'],
        },
        { name: 'privacyText', title: 'Privacy Text', type: 'text', rows: 2, initialValue: 'We respect your privacy. Your information will only be used to respond to your enquiry.' },
        { name: 'buttonText', title: 'Button Text', type: 'string', initialValue: 'Send Message' },
      ],
    },

    {
      name: 'social', title: 'Social Media Links', type: 'object',
      fields: [
        { name: 'facebook', title: 'Facebook URL', type: 'url' },
        { name: 'instagram', title: 'Instagram URL', type: 'url' },
        { name: 'twitter', title: 'X / Twitter URL', type: 'url' },
        { name: 'linkedin', title: 'LinkedIn URL', type: 'url' },
        { name: 'youtube', title: 'YouTube URL', type: 'url' },
        { name: 'whatsapp', title: 'WhatsApp Number - Ex: 919021844023', type: 'string' },
      ],
    },
  ],
  preview: { select: { title: 'title' } },
}