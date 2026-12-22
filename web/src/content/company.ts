// Products, founders, industries, training, FAQs and case studies.
export type ProductStatus = "Draft" | "Coming Soon" | "Beta" | "Available" | "Archived";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  category: string;
  status: ProductStatus; // public label only shown for Coming Soon / Beta
  summary: string;
  description: string;
  groups: { title: string; items: string[] }[];
  audience?: string[];
  cta: string;
  capabilitiesVerified: boolean; // when false, features are labelled as "planned / intended"
  metaTitle: string;
  metaDescription: string;
};

export const products: Product[] = [
  {
    slug: "kokila",
    name: "Kokila AI",
    tagline: "Intelligence that speaks.",
    category: "AI voice and business assistant",
    status: "Beta",
    summary: "AI calling agents and a business assistant that works across voice and text.",
    description:
      "Kokila is Manima's AI product for conversations. Kokila Voice handles inbound and outbound calls; Kokila Business Assistant helps teams query and act on business data by voice or text.",
    groups: [
      {
        title: "Kokila Voice",
        items: [
          "AI calling agents",
          "Conversational customer interaction",
          "Inbound and outbound calling",
          "Appointment assistance",
          "Lead qualification",
          "Campaign management",
          "Call reporting",
        ],
      },
      {
        title: "Kokila Business Assistant",
        items: [
          "Business-oriented AI assistance",
          "Voice and text interaction",
          "ERP integration",
          "CRM integration",
          "Business reporting",
          "Workflow assistance",
        ],
      },
    ],
    cta: "Request a Demo",
    capabilitiesVerified: false,
    metaTitle: "Kokila AI: AI Calling Agent and Business Assistant",
    metaDescription:
      "Kokila AI by Manima: AI voice calling agents for inbound and outbound calls, and a voice and text business assistant connected to ERP and CRM.",
  },
  {
    slug: "manima-hub",
    name: "Manima Hub",
    tagline: "Every client and project in one place.",
    category: "Client and project management",
    status: "Beta",
    summary: "Leads, clients, quotations, invoices, projects and training in one workspace.",
    description:
      "Manima Hub keeps leads, clients, quotations, invoices, projects and training programmes together. Clients get a private page to follow progress and download invoices.",
    groups: [
      {
        title: "Capabilities",
        items: [
          "Lead management",
          "Client management",
          "Quotations",
          "GST invoices",
          "Projects",
          "Training programmes",
          "Team payments",
          "Private client page",
        ],
      },
    ],
    cta: "Explore Manima Hub",
    capabilitiesVerified: false,
    metaTitle: "Manima Hub: Client and Project Management Software",
    metaDescription:
      "Manima Hub keeps leads, clients, quotations, GST invoices, projects and training in one workspace, with a private page for each client.",
  },
  {
    slug: "gymozo",
    name: "Gymozo",
    tagline: "Fresh air for your gym business.",
    category: "Gym and fitness business management software",
    status: "Beta",
    summary: "Memberships, attendance, renewals, enquiries and payments for gyms and studios.",
    description:
      "Gymozo (Gym + Ozone) is management software for gyms, fitness centres, health clubs and training studios, covering the member lifecycle from registration to renewal.",
    audience: ["Gyms", "Fitness centres", "Health clubs", "Training studios"],
    groups: [
      {
        title: "Capabilities",
        items: [
          "Membership management",
          "Member registration",
          "Attendance",
          "Subscription management",
          "Payment tracking",
          "Membership renewals",
          "Staff roles and attendance",
          "Fitness business reporting",
        ],
      },
    ],
    cta: "Book a Gymozo Demo",
    capabilitiesVerified: false,
    metaTitle: "Gymozo: Gym Management Software in India",
    metaDescription:
      "Gymozo is gym and fitness management software for memberships, attendance, renewals, enquiries and payments.",
  },
  {
    slug: "manima-one",
    name: "Manima One",
    tagline: "From first enquiry to paid invoice.",
    category: "CRM and ERP with GST",
    status: "Beta",
    summary: "Enquiries, quotations, orders, stock, GST invoices and payments on one system.",
    description:
      "Manima One takes an enquiry through quotation, order, stock, GST invoice and payment, so sales, stores and accounts work from the same numbers.",
    audience: ["Traders", "Distributors", "Growing companies"],
    groups: [
      {
        title: "Capabilities",
        items: [
          "Enquiries and leads",
          "Quotations",
          "Sales orders",
          "Stock",
          "GST invoices",
          "Payments",
          "Access by role",
          "Business reporting",
        ],
      },
    ],
    cta: "Book a Demo",
    capabilitiesVerified: false,
    metaTitle: "Manima One: CRM and ERP Software with GST",
    metaDescription:
      "Manima One keeps enquiries, quotations, stock, GST invoices and payments on one system for Indian businesses. Book a demo with Team Manima.",
  },
  {
    slug: "aakshara",
    name: "Aakshara",
    tagline: "School and college work, in one place.",
    category: "School and college management",
    status: "Beta",
    summary: "Admissions, attendance, exams, fees and receipts, with a page for parents.",
    description:
      "Aakshara follows a student from admission to results. It has separate editions for schools and colleges, and parents get their own page.",
    audience: ["Schools", "Junior colleges", "Degree colleges", "Engineering colleges"],
    groups: [
      {
        title: "Capabilities",
        items: [
          "Admissions",
          "Student records",
          "Attendance",
          "Timetable",
          "Exams",
          "Fees and receipts",
          "Parent page",
          "College placements",
        ],
      },
    ],
    cta: "Book a Demo",
    capabilitiesVerified: false,
    metaTitle: "Aakshara: School and College Management Software",
    metaDescription:
      "Aakshara by Manima: admissions, attendance, timetable, exams, fees and receipts for schools and colleges, with a page for parents.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export type Founder = {
  slug: string;
  name: string;
  role: string;
  experience: string;
  bio: string;
  expertise: string[];
  photo: string;
  linkedin?: string; // add only verified profile URLs
};

export const founders: Founder[] = [
  {
    slug: "sai-naveen",
    name: "Sai Naveen",
    role: "Founder",
    experience: "Leads Python, AI and automation",
    bio: "Sai Naveen focuses on Python engineering, artificial intelligence, machine learning, intelligent automation, backend architecture and practical technology solutions for business problems.",
    expertise: [
      "Python Software Engineering",
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "AI Agents",
      "Backend Development",
      "API Development",
      "Business Automation",
      "Technology Solutions",
    ],
    photo: "/images/founder-sai-naveen.jpg",
  },
  {
    slug: "srikanth",
    name: "Srikanth",
    role: "Co-founder",
    experience: "5+ years as a Technical Specialist and Full-Stack Developer",
    bio: "Srikanth focuses on full-stack software engineering, technical implementation, application development, system integration and scalable software solutions.",
    expertise: [
      "Full-Stack Development",
      "Technical Architecture",
      "Frontend Engineering",
      "Backend Engineering",
      "Software Development",
      "Application Integration",
      "Technical Implementation",
    ],
    photo: "/images/founder-srikanth.jpg",
  },
];

export type Industry = {
  slug: string;
  name: string;
  intro: string;
  challenges: string[];
  services: string[]; // service slugs
  products: string[]; // product slugs
  useCases: string[]; // illustrative
};

export const industries: Industry[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing",
    intro: "Production, inventory and quality depend on data that often stays on the shop floor.",
    challenges: ["Limited visibility of machine status", "Manual production and stock records", "Disconnected ERP and plant data"],
    services: ["erp-development", "digital-twin-development", "industry-4-0", "ai-ml-development"],
    products: ["manima-one"],
    useCases: ["Production line monitoring", "Defect detection from images", "Procurement to dispatch ERP"],
  },
  {
    slug: "industrial-engineering",
    name: "Industrial Engineering",
    intro: "Engineering firms need connected data, simulation and training environments for complex equipment.",
    challenges: ["Equipment data in vendor-specific formats", "Costly hands-on training", "Manual reporting of asset condition"],
    services: ["digital-twin-development", "iot-industrial-integration", "api-integration"],
    products: [],
    useCases: ["Asset condition dashboards", "Simulation-linked training", "Telemetry data pipelines"],
  },
  {
    slug: "education",
    name: "Education",
    intro: "Institutions manage admissions, academics and communication across many stakeholders.",
    challenges: ["Admission enquiries handled manually", "Students need practical AI skills", "Information scattered across portals"],
    services: ["website-development", "ai-chatbot-development", "custom-software-development"],
    products: ["aakshara"],
    useCases: ["Admissions enquiry chatbot", "Student and faculty portals", "AI workshops for students"],
  },
  {
    slug: "retail-ecommerce",
    name: "Retail and E-commerce",
    intro: "Retailers juggle stock, orders and customer communication across stores and online channels.",
    challenges: ["Stock mismatches across channels", "Slow response to customer questions", "Manual order processing"],
    services: ["ecommerce-development", "crm-development", "ai-chatbot-development"],
    products: ["manima-one"],
    useCases: ["Online store with inventory sync", "Product recommendation assistant", "Demand forecasting"],
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    intro: "Clinics and healthcare providers need dependable scheduling, records workflows and patient communication.",
    challenges: ["Appointment calls during peak hours", "Paper-based administrative processes", "Fragmented patient communication"],
    services: ["ai-voice-agents", "custom-software-development", "business-automation"],
    products: ["kokila"],
    useCases: ["Appointment booking assistant", "Administrative workflow automation", "Internal knowledge assistant"],
  },
  {
    slug: "fitness",
    name: "Fitness",
    intro: "Gyms and studios run on memberships, attendance and renewals.",
    challenges: ["Missed renewals", "Manual attendance and payment tracking", "Limited member communication"],
    services: ["mobile-app-development", "crm-development", "business-automation"],
    products: ["gymozo", "kokila"],
    useCases: ["Membership and renewal management", "Renewal reminder calls", "Trainer scheduling"],
  },
  {
    slug: "interior-design-furniture",
    name: "Interior Design and Furniture",
    intro: "Furniture makers and interior firms coordinate quotes, production, procurement and dispatch.",
    challenges: ["Custom orders tracked on paper", "Material procurement delays", "No view of production status"],
    services: ["erp-development", "crm-development", "custom-software-development"],
    products: ["manima-one"],
    useCases: ["Quotation to dispatch ERP", "Production stage tracking", "Customer order portal"],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    intro: "Real estate businesses depend on fast lead response and disciplined follow-up.",
    challenges: ["Leads from many portals", "Slow first response", "Site visit scheduling by phone"],
    services: ["crm-development", "ai-chatbot-development", "ai-voice-agents"],
    products: ["kokila", "manima-hub"],
    useCases: ["Lead capture and routing", "Site visit scheduling assistant", "Follow-up call automation"],
  },
  {
    slug: "government-public-sector",
    name: "Government and Public Sector",
    intro: "Public organisations need accessible, secure digital services and efficient internal processes.",
    challenges: ["Paper-based workflows", "Citizen information requests", "Accessibility requirements"],
    services: ["custom-software-development", "ai-chatbot-development", "business-automation"],
    products: [],
    useCases: ["Internal workflow digitisation", "Information assistant over approved documents", "Reporting dashboards"],
  },
  {
    slug: "small-medium-businesses",
    name: "Small and Medium Businesses",
    intro: "Growing businesses need practical systems that fit their size and budget.",
    challenges: ["Operations on spreadsheets and WhatsApp", "No single customer view", "Limited in-house IT"],
    services: ["custom-software-development", "business-automation", "website-development"],
    products: ["manima-one", "manima-hub", "kokila"],
    useCases: ["Lead and customer management", "Billing and inventory", "Automated weekly reports"],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);

export type TrainingProgram = {
  slug: "corporate" | "college" | "ai-workshops";
  name: string;
  h1: string;
  intro: string;
  topics: string[];
  formats: string[];
  metaTitle: string;
  metaDescription: string;
};

export const training: TrainingProgram[] = [
  {
    slug: "corporate",
    name: "Corporate Training",
    h1: "Corporate AI and Automation Training",
    intro:
      "Practical, department-specific sessions that help employees use AI tools and automation responsibly in their daily work.",
    topics: [
      "AI tools for business productivity",
      "ChatGPT and Claude for work",
      "Generative AI fundamentals",
      "Prompt engineering",
      "AI-powered Excel",
      "Reporting automation",
      "n8n workflows",
      "Business process automation",
      "Responsible AI usage",
      "Department-specific AI adoption",
    ],
    formats: ["On-site at your office", "Live online", "Half-day, full-day or multi-week programmes"],
    metaTitle: "Corporate AI Training in Hyderabad",
    metaDescription:
      "Generative AI, prompt engineering, AI-powered Excel and automation training for employees, delivered on-site or online by Manima.",
  },
  {
    slug: "college",
    name: "College Training",
    h1: "AI and Software Training for Colleges",
    intro:
      "Hands-on programmes that take students from fundamentals to building working projects with Python, machine learning and generative AI.",
    topics: [
      "Artificial intelligence fundamentals",
      "Python development",
      "Machine learning",
      "Generative AI",
      "AI tools and prompt engineering",
      "AI agents",
      "Software development",
      "Project-based learning",
      "Career-oriented technical training",
    ],
    formats: ["On-campus workshops", "Semester-aligned programmes", "Faculty development sessions"],
    metaTitle: "AI Workshops and Training for Colleges in Hyderabad",
    metaDescription:
      "AI, machine learning, Python and generative AI workshops and programmes for engineering and degree colleges, by Manima AI-Tech Solutions.",
  },
  {
    slug: "ai-workshops",
    name: "AI Workshops",
    h1: "Practical AI Workshops",
    intro:
      "Focused, hands-on workshops on a single topic, for teams, departments, student groups or faculty.",
    topics: [
      "Generative AI for everyday work",
      "Prompt engineering in practice",
      "Building an AI chatbot",
      "Automating reports with AI and n8n",
      "Introduction to AI agents",
      "Machine learning with Python",
    ],
    formats: ["2 to 4 hour sessions", "One-day intensives", "On-site or online"],
    metaTitle: "Artificial Intelligence Workshops in Hyderabad",
    metaDescription:
      "Hands-on AI workshops on generative AI, prompt engineering, chatbots, automation and machine learning for companies and colleges.",
  },
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What kind of projects does Manima take on?",
    a: "Custom business software, websites, mobile apps, ERP and CRM systems, AI/ML applications, AI chatbots and agents, Digital Twin and industrial software integration, business automation and technology training.",
  },
  {
    q: "Do you work with small businesses?",
    a: "Yes. Many of the problems we solve, such as moving operations off spreadsheets or capturing leads properly, are most common in small and medium businesses. We scope work in phases so it fits the budget.",
  },
  {
    q: "Does every AI project need a custom-trained model?",
    a: "No. Many business problems are solved well with existing models or APIs combined with good data handling and software engineering. We recommend custom training only when the problem requires it.",
  },
  {
    q: "What does Manima do in a Digital Twin project?",
    a: "We are the software engineering and integration partner: backend, data pipelines, APIs, dashboards and the connection to 3D, simulation or VR environments. Hardware, PLC programming and safety-critical controls are handled by qualified specialists.",
  },
  {
    q: "How is a project priced?",
    a: "After an initial discussion we prepare a written scope and a phased estimate. Pricing depends on modules, integrations and timelines, so we do not quote fixed prices without understanding the requirement.",
  },
  {
    q: "Who owns the source code?",
    a: "For custom development, ownership of the source code and data is agreed in the contract. Our standard position is that the client owns the custom code written for them.",
  },
  {
    q: "Where are you located?",
    a: "Manima AI-Tech Solutions is based in Hyderabad, Telangana, and works with clients across India and internationally, on-site or remotely.",
  },
];

export type CaseStudyStatus = "Delivered" | "Ongoing" | "Proposal" | "Internal";
export type CaseStudy = {
  slug: string;
  client: string;
  category: string;
  scope: string[];
  status: CaseStudyStatus;
  approvedForPublication: boolean; // must be true (with written client permission) before display
};

// Records from the brief. Hidden until delivery status and client permission are verified.
export const caseStudies: CaseStudy[] = [
  {
    slug: "gaurangadham-books",
    client: "Gaurangadham Books",
    category: "Inventory and Book Distribution Management",
    scope: ["Inventory", "Distribution management", "Sales management", "Role-based access", "Reporting", "QR registration", "Outreach management"],
    status: "Delivered",
    approvedForPublication: false,
  },
  {
    slug: "sagar-air-systems",
    client: "Sagar Air Systems",
    category: "Inventory Solutions and Corporate AI Training",
    scope: ["Inventory management", "Business automation", "Corporate AI training", "Employee productivity"],
    status: "Ongoing",
    approvedForPublication: false,
  },
  {
    slug: "sriram-furniture",
    client: "Sriram Furniture",
    category: "Manufacturing ERP",
    scope: ["Sales", "CRM", "Production management", "Procurement", "Inventory", "Dispatch", "Billing", "Reporting"],
    status: "Proposal",
    approvedForPublication: false,
  },
];

export const publishedCaseStudies = () => caseStudies.filter((c) => c.approvedForPublication);

// Client testimonials. Add only real quotes, word for word, with the client's written permission,
// then set approvedForPublication: true. The homepage section stays hidden until one is approved.
// Clients who may provide quotes: Gaurangadham Books, Sagar Air Systems, Sriram Furniture.
export type Testimonial = { quote: string; name: string; role: string; company: string; approvedForPublication: boolean };
export const testimonials: Testimonial[] = [];
export const publishedTestimonials = () => testimonials.filter((t) => t.approvedForPublication);
export const clientLogos: { name: string; src: string }[] = [];
