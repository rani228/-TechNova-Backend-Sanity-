export default {
  name: "careersPage",
  title: "Careers Page",
  type: "document",
  fields: [
    // ===== 1. BANNER =====
    { name: "bannerTitle", title: "Banner Title", type: "string", initialValue: "Career Opportunities." },
    { name: "bannerDesc", title: "Banner Description", type: "text" },

    // ===== 2. WHY TECHNOVA =====
    { name: "whyLabel", title: "Why Label", type: "string", initialValue: "— WHY TECHNOVA" },
    { name: "whyHeading", title: "Why Heading", type: "string" },
    { name: "whyRightText", title: "Why Right Text", type: "text" },
    {
      name: "whyCards", title: "Why Cards", type: "array",
      of: [{
        type: "object",
        fields: [
          { name: "num", title: "Number", type: "string" },
          { name: "title", title: "Title", type: "string" },
          { name: "desc", title: "Description", type: "text" },
          { name: "tag", title: "Tag", type: "string" },
        ],
      }],
    },

    // ===== 3. OPPORTUNITIES =====
    { name: "oppLabel", title: "Opportunities Label", type: "string", initialValue: "— OPPORTUNITIES" },
    { name: "oppHeading", title: "Opportunities Heading", type: "string" },
    {
      name: "jobs", title: "Jobs", type: "array",
      of: [{ type: "reference", to: [{ type: "job" }] }],
      description: "Ithe job select kara - Nasel tar frontend var 3 fallback jobs distil",
    },

    // ===== 4. PERKS =====
    { name: "perksTitle", title: "Perks Title", type: "string", initialValue: "Perks & Benefits" },
    { name: "perksSub", title: "Perks Subtitle", type: "string" },
    { name: "perks", title: "Perks List", type: "array", of: [{ type: "string" }] },

    // ===== 5. HIRING PROCESS =====
    { name: "processTitle", title: "Process Title", type: "string", initialValue: "How Hiring Works" },
    { name: "processSub", title: "Process Subtitle", type: "string" },
    {
      name: "processSteps", title: "Process Steps", type: "array",
      of: [{
        type: "object",
        fields: [
          { name: "step", title: "Step Number", type: "string" },
          { name: "title", title: "Title", type: "string" },
          { name: "desc", title: "Description", type: "string" },
        ],
      }],
    },

    // ===== 6. LIFE / CULTURE =====
    { name: "lifeLabel", title: "Life Label", type: "string", initialValue: "— LIFE AT TECHNOVA" },
    { name: "lifeTitle", title: "Life Title", type: "string" },
    { name: "lifeSub", title: "Life Subtitle", type: "text" },
    { name: "cultureHeading", title: "Culture Heading", type: "string" },
    { name: "cultureDesc", title: "Culture Description", type: "text" },
    {
      name: "cultureCards", title: "Culture Cards", type: "array",
      of: [{
        type: "object",
        fields: [
          { name: "num", title: "Number", type: "string" },
          { name: "title", title: "Title", type: "string" },
          { name: "desc", title: "Description", type: "text" },
        ],
      }],
    },
    {
      name: "cultureStats", title: "Culture Stats", type: "array",
      of: [{
        type: "object",
        fields: [
          { name: "value", title: "Value", type: "string" },
          { name: "label", title: "Label", type: "string" },
        ],
      }],
    },
    { name: "cultureQuote", title: "Culture Quote", type: "text" },
    { name: "cultureQuoteBy", title: "Quote By", type: "string" },

    // ===== 7. CTA =====
    { name: "ctaTitle", title: "CTA Title", type: "string", initialValue: "Don't See Your Role?" },
    { name: "ctaDesc", title: "CTA Description", type: "text" },
  ],
  preview: {
    prepare() {
      return { title: "Careers Page" };
    },
  },
};