// Company facts. Only verified details belong here (see CONTENT_APPROVAL_CHECKLIST.md).
export const site = {
  name: "Manima AI-Tech Solutions",
  brand: "Manima",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.manima.co.in").replace(/\/$/, ""),
  tagline: "We provide solutions for your business problems.",
  description:
    "Manima AI-Tech Solutions is a Hyderabad software engineering company building custom software, AI/ML applications, AI chatbots and agents, Digital Twin and Industry 4.0 integrations, and running corporate and college technology training.",
  email: "business@manima.co.in",
  phone: "+91 93912 67369",
  phoneHref: "tel:+919391267369",
  whatsapp: "https://wa.me/919391267369",
  location: {
    city: "Hyderabad",
    region: "Telangana",
    country: "India",
    countryCode: "IN",
  },
  // Udyam registration number intentionally omitted until the certificate is verified.
  registration: "Udyam-registered MSME",
  social: [] as { label: string; href: string }[], // add verified profiles only
};

export const absoluteUrl = (path = "/") => `${site.url}${path === "/" ? "" : path}`;
