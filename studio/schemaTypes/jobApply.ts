export default {
  name: "application",
  title: "Job Application",
  type: "document",
  fields: [
    // Job Reference
    { name: "job", title: "Applied For Job", type: "reference", to: [{ type: "job" }] },
    { name: "jobTitle", title: "Job Title (Backup)", type: "string" },

    // Step 1 - Personal Info
    { name: "firstName", title: "First Name", type: "string" },
    { name: "lastName", title: "Last Name", type: "string" },
    { name: "email", title: "Email Address", type: "string" },
    { name: "mobile", title: "Mobile Number", type: "string" },
    { name: "whatsapp", title: "WhatsApp Number", type: "string" },
    { name: "gender", title: "Gender", type: "string" },
    { name: "dob", title: "Date of Birth", type: "date" },
    { name: "country", title: "Country", type: "string" },
    { name: "state", title: "State", type: "string" },
    { name: "city", title: "City", type: "string" },
    { name: "address", title: "Current Address", type: "text" },
    { name: "linkedin", title: "LinkedIn Link", type: "url" },
    { name: "portfolio", title: "Portfolio Link", type: "url" },

    // Step 2 - Candidate Type
    { name: "candidateType", title: "Candidate Type", type: "string", options: { list: ["Fresher", "Experienced", "Student / Intern", "Working Professional"] } },

    // Step 3 - Education
    { name: "education", title: "Highest Education", type: "string" },
    { name: "college", title: "College / University", type: "string" },
    { name: "year", title: "Passing Year", type: "string" },

    // Step 4 - Skills
    { name: "skills", title: "Skills", type: "string" },
    { name: "experience", title: "Experience", type: "string" },

    // Step 5 - Availability
    { name: "availability", title: "Availability", type: "string" },
    { name: "notice", title: "Notice Period / Note", type: "string" },

    // Step 6 - Documents
    { name: "resume", title: "Resume (PDF)", type: "file", options: { accept: ".pdf" } },
    { name: "resumeName", title: "Resume File Name", type: "string" },
    { name: "coverLetter", title: "Cover Letter", type: "text" },

    // Status - HR sathi
    {
      name: "status", title: "Status", type: "string",
      initialValue: "New",
      options: { list: ["New", "Shortlisted", "Interview", "Selected", "Rejected"] }
    },
  ],
  preview: {
    select: { title: "firstName", subtitle: "jobTitle", status: "status" },
    prepare({ title, subtitle, status }: any) {
      return {
        title: title || "New Application",
        subtitle: `${subtitle || "Job"} • ${status || "New"}`,
      };
    },
  },
};