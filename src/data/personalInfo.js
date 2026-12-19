/**
 * Personal & Brand Information
 * Update links, contact info, and titles here.
 */
const baseUrl = import.meta.env.BASE_URL;

export const personalInfo = {
  name: "Khaled Abdullah El-Sayed",
  monogram: "KA.",
  brandLogo: "<Khaled />",
  title: "Software Engineer | Full-Stack Web Developer",
  tagline: "Full-Stack Engineer specializing in scalable backend architectures and modern web applications.",
  
  // Replace with your personal photo in public/profile.jpg
  // If profile.jpg is not found, the website gracefully falls back to profile-placeholder.svg
  photo: `${baseUrl}profile.jpg`,
  photoFallback: `${baseUrl}profile-placeholder.svg`,

  coreTechPills: [
    "NestJS",
    "Node.js",
    "React.js",
    "TypeScript",
    "MongoDB",
    "Express.js",
    "Redis",
    "GraphQL",
    "Docker",
  ],

  socials: {
    github: "https://github.com/khaledabdo-7",
    linkedin: "https://www.linkedin.com/in/khaled-abdoo",
    whatsapp: "https://wa.me/201067667288",
    whatsappDisplay: "+20 106 766 7288",
    email: "dev.khaled.abdullah@gmail.com",
    emailMailto: "mailto:dev.khaled.abdullah@gmail.com",
    emailGmailWeb: "https://mail.google.com/mail/?view=cm&fs=1&to=dev.khaled.abdullah@gmail.com",
  },
};
