export const siteConfig = {
  name: "RSVS Educational Institute",
  shortName: "RSVS",
  logo: "/images/rsvs-logo.png",
  description:
    "Quality education for school, professional, and career development — online and offline programmes.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/courses", label: "Courses" },
    { href: "/gallery", label: "Gallery" },
    { href: "/notices", label: "Notices" },
    { href: "/admission", label: "Admission" },
    { href: "/login", label: "Student Portal" },
    { href: "/contact", label: "Contact" },
  ],
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
  },
  map: {
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.0!2d77.2!3d28.6!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDM2JzAwLjAiTiA3N8KwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1",
    directionsUrl: "https://maps.google.com",
  },
} as const;
