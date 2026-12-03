// Service catalogue. Content is factual capability description; examples are labelled illustrative.
export type ServiceCategory = "software" | "ai" | "transformation" | "cloud";
export type EnquiryKind = "general" | "ai" | "chatbot" | "digital_twin" | "training";

export type Service = {
  slug: string;
  category: ServiceCategory;
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  summary: string; // one line for menus and lists
  intro: string;
  problems: string[];
  approach: string; // how Manima solves it
  offerings: string[];
  benefits: string[];
  process?: { title: string; text: string }[];
  examples?: string[]; // illustrative, not client work
  cta: string;
  enquiry: EnquiryKind;
  related: string[];
};

export const categories: { id: ServiceCategory; label: string; blurb: string }[] = [
  { id: "software", label: "Software Engineering", blurb: "Custom applications, websites, mobile apps, ERP and CRM." },
  { id: "ai", label: "Artificial Intelligence", blurb: "AI/ML software, generative AI, chatbots, agents and voice agents." },
  { id: "transformation", label: "Digital Transformation", blurb: "Digital Twin, Industry 4.0, IoT integration, automation and APIs." },
  { id: "cloud", label: "Cloud and Infrastructure", blurb: "Cloud engineering, DevOps and application maintenance." },
];

const deliveryProcess = [
  { title: "Understand", text: "A working session on the business problem, users, current tools and constraints." },
  { title: "Define", text: "A written scope with modules, integrations, acceptance criteria and a phased estimate." },
  { title: "Build", text: "Short iterations with a working build you can review, not slide decks." },
  { title: "Test", text: "Functional, integration and user acceptance testing against the agreed criteria." },
  { title: "Deploy", text: "Release to your cloud or on-premise environment, with documentation and handover." },
  { title: "Support", text: "Maintenance, monitoring and improvements as your operations change." },
];

export const services: Service[] = [
  {
    slug: "custom-software-development",
    category: "software",
    name: "Custom Software Development",
    h1: "Custom Software Built Around How Your Business Actually Works",
    metaTitle: "Custom Software Development Company in Hyderabad",
    metaDescription:
      "Manima builds custom web applications, internal platforms, portals, workflow systems and dashboards for businesses in Hyderabad and across India.",
    summary: "Business applications, portals, workflow systems and legacy modernisation.",
    intro:
      "Off-the-shelf tools rarely match the way a growing business runs. We design and build software around your processes, your data and your people, so the system supports the work instead of getting in the way.",
    problems: [
      "Operations run on spreadsheets, WhatsApp groups and manual follow-ups.",
      "Several disconnected tools hold different versions of the same data.",
      "An ageing application is hard to change and depends on one person.",
      "Managers cannot see the status of work without asking someone.",
    ],
    approach:
      "We map the workflow first, then build a role-based web application with a clean data model, an API layer and reports that answer the questions your team actually asks. Each release is usable on its own, so value arrives early.",
    offerings: [
      "Enterprise software applications",
      "Business management applications",
      "Custom web applications",
      "Internal management platforms",
      "Customer and vendor portals",
      "Inventory applications",
      "Workflow management systems",
      "Reporting dashboards",
      "Role-based business applications",
      "Legacy software modernisation",
      "Custom SaaS development",
    ],
    benefits: [
      "Software that follows your process rather than forcing a new one.",
      "One source of truth for operational data.",
      "Clear access control by role and department.",
      "Full ownership of the source code and data.",
    ],
    process: deliveryProcess,
    cta: "Discuss Your Software Requirements",
    enquiry: "general",
    related: ["erp-development", "api-integration", "business-automation"],
  },
  {
    slug: "website-development",
    category: "software",
    name: "Website Development",
    h1: "Business Websites That Bring In Enquiries",
    metaTitle: "Website Development Company in Hyderabad",
    metaDescription:
      "Corporate, business and educational websites built for speed, search visibility and lead generation, by Manima AI-Tech Solutions, Hyderabad.",
    summary: "Corporate, business and educational websites built to generate enquiries.",
    intro:
      "A website should explain what you do in seconds and make it easy to contact you. We build fast, search-friendly websites with clear structure, working enquiry forms and analytics you can trust.",
    problems: [
      "The current site looks dated and does not reflect the business.",
      "Visitors arrive but rarely enquire.",
      "Pages are slow on mobile and hard to update.",
      "Search engines index little of the content.",
    ],
    approach:
      "We start with the questions your customers ask, structure the pages around them, and build on a modern framework with server rendering, structured data and an admin area for content updates.",
    offerings: [
      "Corporate websites",
      "Business websites",
      "SEO-friendly websites",
      "Educational websites",
      "Product landing pages",
      "Customer portals",
      "Website maintenance",
      "Website redesign",
      "Performance optimisation",
    ],
    benefits: [
      "Clear messaging and a structured enquiry path.",
      "Technical SEO foundations built in, not added later.",
      "Fast loading on mobile networks.",
      "Content your team can update without a developer.",
    ],
    process: deliveryProcess,
    cta: "Request a Website Proposal",
    enquiry: "general",
    related: ["ecommerce-development", "ai-chatbot-development", "cloud-devops"],
  },
  {
    slug: "ecommerce-development",
    category: "software",
    name: "E-commerce Development",
    h1: "E-commerce Platforms That Are Simple to Run",
    metaTitle: "E-commerce Website Development in Hyderabad",
    metaDescription:
      "Online stores with product catalogues, payment gateway integration, order management and inventory links, built by Manima AI-Tech Solutions.",
    summary: "Online stores, catalogues, payments and order management.",
    intro:
      "Selling online involves more than a storefront. We build e-commerce platforms that connect catalogue, payments, orders and inventory so the back office keeps pace with the shop.",
    problems: [
      "Orders are copied by hand from the website into billing.",
      "Stock levels online do not match the warehouse.",
      "Marketplace fees make direct sales attractive, but the site is not ready.",
    ],
    approach:
      "We build the storefront and the admin together: product catalogue management, an Indian payment gateway, order workflows and, where needed, a link to your inventory or ERP.",
    offerings: [
      "E-commerce platforms",
      "Product catalogue management",
      "Payment gateway integration",
      "Order and fulfilment workflows",
      "Inventory synchronisation",
      "Customer accounts and portals",
    ],
    benefits: [
      "Orders flow straight into operations.",
      "One catalogue to maintain.",
      "Direct relationship with your customers.",
    ],
    process: deliveryProcess,
    cta: "Request a Website Proposal",
    enquiry: "general",
    related: ["website-development", "erp-development", "api-integration"],
  },
  {
    slug: "mobile-app-development",
    category: "software",
    name: "Mobile Application Development",
    h1: "Mobile Applications for Customers and Teams",
    metaTitle: "Mobile App Development Company in Hyderabad",
    metaDescription:
      "Android and cross-platform mobile applications connected to your business systems, by Manima AI-Tech Solutions, Hyderabad.",
    summary: "Android and cross-platform apps connected to your systems.",
    intro:
      "Field staff, members and customers increasingly expect a mobile app. We build Android and cross-platform applications that talk to the same backend as your web systems.",
    problems: [
      "Field teams report work on paper or by phone call.",
      "Customers want self-service but only a website exists.",
      "Separate mobile and web systems drift apart.",
    ],
    approach:
      "We design the API first so web and mobile share one backend, then build the app with a cross-platform toolkit where it suits the requirement, or native Android where device features demand it.",
    offerings: [
      "Android applications",
      "Cross-platform applications",
      "Business management applications",
      "Customer-facing mobile applications",
      "Mobile dashboards",
      "Internal enterprise applications",
      "API-connected mobile applications",
    ],
    benefits: [
      "One backend for web and mobile.",
      "Offline-aware design for field use where required.",
      "Store publishing and update support.",
    ],
    process: deliveryProcess,
    cta: "Discuss Your Mobile Application",
    enquiry: "general",
    related: ["custom-software-development", "api-integration", "cloud-devops"],
  },
  {
    slug: "erp-development",
    category: "software",
    name: "ERP Development",
    h1: "Custom ERP Systems for Growing Businesses",
    metaTitle: "ERP Software Development Company in Hyderabad",
    metaDescription:
      "Custom ERP for inventory, procurement, manufacturing, sales, billing and multi-branch operations, built by Manima AI-Tech Solutions.",
    summary: "Inventory, procurement, manufacturing, billing and multi-branch ERP.",
    intro:
      "When a business outgrows spreadsheets, generic ERP products often bring heavy licences and modules nobody uses. A custom ERP covers the operations you run, in the order you run them.",
    problems: [
      "Purchase, stock and sales live in separate files.",
      "Production status is known only on the shop floor.",
      "Branch data is consolidated by hand at month end.",
      "Billing errors come from re-keyed data.",
    ],
    approach:
      "We model your operations end to end, from enquiry to dispatch and invoice, and deliver the ERP in modules so each department moves over when it is ready.",
    offerings: [
      "Custom ERP systems",
      "Inventory management",
      "Procurement and purchase management",
      "Manufacturing operations",
      "Sales management",
      "Billing and invoicing",
      "Vendor management",
      "Employee management",
      "Multi-branch operations",
      "Reporting dashboards",
      "Financial system integrations",
    ],
    benefits: [
      "Modules that match your departments.",
      "Real-time stock and order visibility.",
      "Fewer manual reconciliations.",
      "No per-user licence lock-in.",
    ],
    process: deliveryProcess,
    cta: "Automate Your Business Operations",
    enquiry: "general",
    related: ["crm-development", "business-automation", "industry-4-0"],
  },
  {
    slug: "crm-development",
    category: "software",
    name: "CRM Development",
    h1: "CRM Systems That Your Sales Team Will Use",
    metaTitle: "CRM Development Company in Hyderabad",
    metaDescription:
      "Custom CRM for lead management, sales pipelines, customer records and follow-ups, integrated with your website, WhatsApp and ERP.",
    summary: "Lead management, sales pipelines and customer records.",
    intro:
      "Leads arrive from the website, phone, WhatsApp and referrals. A CRM built around your sales process makes sure each one is recorded, followed up and measured.",
    problems: [
      "Enquiries are lost between inboxes and phones.",
      "No one knows which follow-ups are overdue.",
      "Marketing spend cannot be linked to won business.",
    ],
    approach:
      "We build a pipeline that mirrors your sales stages, connect your enquiry channels to it and add the reports managers need, from response time to won value by source.",
    offerings: [
      "Custom CRM systems",
      "Lead management",
      "Customer management",
      "Sales pipelines and quotations",
      "Follow-up reminders",
      "Website and WhatsApp lead capture",
      "CRM and ERP integration",
      "Sales reporting",
    ],
    benefits: [
      "Every enquiry captured with its source.",
      "Clear ownership of each lead.",
      "Pipeline and conversion reporting.",
    ],
    process: deliveryProcess,
    cta: "Automate Your Business Operations",
    enquiry: "general",
    related: ["erp-development", "ai-chatbot-development", "business-automation"],
  },
  {
    slug: "ai-ml-development",
    category: "ai",
    name: "AI/ML Development",
    h1: "Custom AI and Machine Learning Software Development",
    metaTitle: "AI and ML Development Company in Hyderabad, India",
    metaDescription:
      "Custom AI software, machine learning models, predictive analytics, NLP and document processing, engineered in Python by Manima AI-Tech Solutions.",
    summary: "Machine learning, predictive analytics, NLP and intelligent document processing.",
    intro:
      "Transform business data and operational challenges into intelligent software applications using artificial intelligence, machine learning and scalable Python engineering.",
    problems: [
      "Decisions depend on manual review of large volumes of data or documents.",
      "Forecasts are based on last year's numbers and intuition.",
      "Quality or anomaly checks are done by eye.",
      "An AI pilot worked in a notebook but never reached production.",
    ],
    approach:
      "We treat AI as software engineering. We confirm the business question and the data first, choose the simplest approach that works, which is often an existing model or API rather than training from scratch, and deliver it as a tested service inside your application.",
    offerings: [
      "Custom AI software applications",
      "Machine learning model development",
      "Predictive analytics and business forecasting",
      "Classification and recommendation systems",
      "Anomaly detection",
      "Natural language processing",
      "Intelligent document processing",
      "Computer vision integrations",
      "AI-powered dashboards and data applications",
      "Model deployment and AI API integration",
      "Model monitoring and evaluation",
    ],
    benefits: [
      "Models delivered as working software, not reports.",
      "Evaluation against agreed business measures before go-live.",
      "Python services that your systems can call through an API.",
      "Monitoring so performance is visible after launch.",
    ],
    process: [
      { title: "Business problem", text: "Define the decision to support and how success will be measured." },
      { title: "Data", text: "Collect, review and prepare the data that exists, and identify gaps." },
      { title: "Model selection", text: "Choose between existing models, APIs or custom training." },
      { title: "Training or integration", text: "Train, fine-tune or integrate the model, as the problem requires." },
      { title: "Evaluation", text: "Test against held-out data and the agreed business measures." },
      { title: "API and integration", text: "Wrap the model in an API and connect it to your software." },
      { title: "Deployment", text: "Release to cloud or on-premise infrastructure." },
      { title: "Monitoring", text: "Track quality and drift, and improve over time." },
    ],
    examples: [
      "Manufacturing defect detection from production images",
      "Sales demand forecasting",
      "Inventory requirement prediction",
      "Document classification",
      "Customer enquiry categorisation",
      "Intelligent business reporting",
      "Predictive maintenance support",
    ],
    cta: "Discuss Your AI Project",
    enquiry: "ai",
    related: ["generative-ai", "ai-chatbot-development", "digital-twin-development"],
  },
  {
    slug: "generative-ai",
    category: "ai",
    name: "Generative AI",
    h1: "Generative AI Applications for Real Business Work",
    metaTitle: "Generative AI Development Company in India",
    metaDescription:
      "LLM-powered applications, retrieval-augmented generation (RAG), enterprise knowledge assistants and structured information extraction, by Manima.",
    summary: "LLM applications, RAG, knowledge assistants and information extraction.",
    intro:
      "Large language models are useful when they are grounded in your own information and connected to your systems with the right controls. We build generative AI applications that do specific jobs well.",
    problems: [
      "Staff spend hours searching policies, manuals and past documents.",
      "Information arrives in emails and PDFs and must be re-typed.",
      "Teams use public AI tools with company data and no oversight.",
    ],
    approach:
      "We build retrieval-augmented generation (RAG) systems over approved documents, with access control, source citations and evaluation, and connect them to your applications through secure APIs.",
    offerings: [
      "LLM-powered business applications",
      "Retrieval-augmented generation (RAG)",
      "Enterprise knowledge assistants",
      "Document question-answering systems",
      "AI-powered search",
      "Intelligent content workflows",
      "Structured information extraction",
      "AI-assisted business operations",
      "Custom enterprise AI assistants",
      "Agentic AI workflows",
    ],
    benefits: [
      "Answers grounded in your approved documents, with sources.",
      "Access rules that respect existing permissions.",
      "Choice of model provider, including private deployment options.",
    ],
    process: deliveryProcess,
    cta: "Discuss Your AI Project",
    enquiry: "ai",
    related: ["ai-ml-development", "ai-agents", "ai-chatbot-development"],
  },
  {
    slug: "ai-chatbot-development",
    category: "ai",
    name: "AI Chatbot Development",
    h1: "Intelligent AI Chatbots Built for Your Business",
    metaTitle: "AI Chatbot Development Company in Hyderabad",
    metaDescription:
      "Website, customer support, WhatsApp and knowledge-base AI chatbots with CRM integration and human handoff, built by Manima AI-Tech Solutions.",
    summary: "Website, support, WhatsApp and knowledge-base chatbots with human handoff.",
    intro:
      "A good chatbot answers from approved information, collects the details your team needs and hands over to a person when it should. We build chatbots that do exactly that, on your website, WhatsApp or internal tools.",
    problems: [
      "The same customer questions are answered by hand every day.",
      "Enquiries outside office hours wait until the next morning.",
      "Leads from chat arrive without the details sales needs.",
    ],
    approach:
      "Each message passes through a secured backend that retrieves from an approved knowledge base, applies the language model or rules engine, calls only authorised business tools and escalates to a human when confidence is low or the customer asks.",
    offerings: [
      "Website AI chatbots",
      "Customer support chatbots",
      "Product recommendation assistants",
      "Enterprise knowledge and HR assistants",
      "Educational chatbots",
      "Lead generation and appointment booking chatbots",
      "Internal employee assistants",
      "Multilingual chatbots",
      "WhatsApp chatbots through authorised Business APIs",
      "CRM- and ERP-connected chatbots",
      "Document-based AI assistants",
    ],
    benefits: [
      "Faster responses to customers.",
      "Less repetitive support work.",
      "Support outside normal operating hours.",
      "Structured lead collection into your CRM.",
      "Consistent answers from approved knowledge.",
    ],
    process: deliveryProcess,
    cta: "Build an AI Chatbot for Your Business",
    enquiry: "chatbot",
    related: ["ai-agents", "generative-ai", "crm-development"],
  },
  {
    slug: "ai-agents",
    category: "ai",
    name: "AI Agents",
    h1: "AI Agents That Complete Business Tasks",
    metaTitle: "Agentic AI Development Services in India",
    metaDescription:
      "AI agents that qualify leads, assist staff and execute approved workflows across your CRM and ERP, with permissions and human oversight.",
    summary: "Agents that execute approved workflows across CRM and ERP.",
    intro:
      "Where a chatbot answers questions, an AI agent can take action: look up a record, prepare a quotation draft, update a CRM entry or start a workflow, within permissions you define.",
    problems: [
      "Staff copy information between systems to complete routine tasks.",
      "Lead qualification takes time away from selling.",
      "Reports are compiled by hand every week.",
    ],
    approach:
      "We design agents with a narrow, well-defined set of tools, explicit permissions, logged actions and human approval for anything consequential.",
    offerings: [
      "Agentic AI systems",
      "Workflow execution agents",
      "AI business assistants",
      "Lead qualification agents",
      "Business reporting assistants",
      "CRM- and ERP-connected AI agents",
    ],
    benefits: [
      "Routine multi-step tasks completed consistently.",
      "Every action logged and reviewable.",
      "Human approval where it matters.",
    ],
    process: deliveryProcess,
    cta: "Automate Your Business with AI Agents",
    enquiry: "ai",
    related: ["ai-voice-agents", "ai-chatbot-development", "business-automation"],
  },
  {
    slug: "ai-voice-agents",
    category: "ai",
    name: "AI Voice Agents",
    h1: "AI Voice Agents for Calls and Appointments",
    metaTitle: "AI Voice Agent Development in India",
    metaDescription:
      "AI receptionists and inbound or outbound calling agents for appointments, lead qualification and customer support, including Manima's Kokila AI.",
    summary: "AI receptionists and calling agents, including Kokila AI.",
    intro:
      "Voice agents answer and place calls in natural language, handle routine conversations and pass the rest to your team. Manima's own product, Kokila AI, is built for this.",
    problems: [
      "Calls go unanswered during busy hours.",
      "Outbound reminder and follow-up calls take up staff time.",
      "Call outcomes are not recorded consistently.",
    ],
    approach:
      "We combine speech recognition, a language model and speech synthesis with your business rules, telephony provider and CRM. Voice capabilities depend on the chosen telephony and speech providers, which we confirm during scoping.",
    offerings: [
      "AI receptionists",
      "AI customer support agents",
      "Inbound calling agents",
      "Outbound calling agents",
      "AI appointment assistants",
      "Lead qualification calls",
      "Multilingual voice assistants",
    ],
    benefits: [
      "Calls answered consistently.",
      "Structured call notes in your CRM.",
      "Escalation to a person when needed.",
    ],
    process: deliveryProcess,
    cta: "Automate Your Business with AI Agents",
    enquiry: "ai",
    related: ["ai-agents", "ai-chatbot-development", "crm-development"],
  },
  {
    slug: "digital-twin-development",
    category: "transformation",
    name: "Digital Twin Technology",
    h1: "Digital Twin Software Solutions for Connected Industries",
    metaTitle: "Digital Twin Development Company in India",
    metaDescription:
      "Digital Twin backend software, industrial data integration, real-time monitoring dashboards and 3D/VR visualisation integration, by Manima AI-Tech Solutions.",
    summary: "Connect machines, data and digital models for monitoring and analysis.",
    intro:
      "Connect physical operations with digital systems through intelligent software, real-time data integration, industrial dashboards and interactive digital environments.",
    problems: [
      "Machine status is visible only on the shop floor.",
      "Sensor and controller data is collected but not used.",
      "A 3D model exists but is not connected to live operations.",
      "Training on real equipment is costly or unsafe.",
    ],
    approach:
      "Manima works as the software engineering and systems integration partner. We build the backend, data pipelines, APIs, dashboards and the link to 3D, simulation or VR environments. Hardware, PLC programming and safety-critical controls stay with qualified specialists.",
    offerings: [
      "Digital Twin backend software",
      "Asset management platforms",
      "Industrial API development",
      "IoT data integration and machine telemetry ingestion",
      "Industrial data pipelines",
      "Real-time monitoring dashboards",
      "Equipment status monitoring",
      "Historical data management",
      "Digital asset state synchronisation",
      "Event-driven software architecture",
      "Industrial reporting, alerts and notifications",
      "Digital simulation integration",
      "Role-based industrial applications",
      "Digital Twin administration platforms",
      "AI/ML integration for industrial data",
    ],
    benefits: [
      "Remote visibility of equipment and processes.",
      "Historical data ready for analysis.",
      "A foundation for predictive maintenance.",
      "Safer training through simulation.",
    ],
    examples: [
      "Manufacturing equipment monitoring",
      "Industrial training environments",
      "Factory process visualisation",
      "Machine operational dashboards",
      "Production line monitoring",
      "Equipment health analysis",
      "Energy usage monitoring",
      "Remote operational visibility",
    ],
    cta: "Discuss Your Digital Twin Project",
    enquiry: "digital_twin",
    related: ["industry-4-0", "iot-industrial-integration", "ai-ml-development"],
  },
  {
    slug: "industry-4-0",
    category: "transformation",
    name: "Industry 4.0",
    h1: "Industry 4.0 Software for Connected Manufacturing",
    metaTitle: "Industry 4.0 Software Development in India",
    metaDescription:
      "Connected manufacturing software, production monitoring, industrial dashboards and data integration for Indian manufacturers, by Manima.",
    summary: "Connected manufacturing software and production monitoring.",
    intro:
      "Industry 4.0 is the practical work of connecting machines, people and business systems so decisions are based on current data. We build the software layer that makes that connection useful.",
    problems: [
      "Production planning and the shop floor use different information.",
      "OEE and downtime are estimated, not measured.",
      "ERP has no link to machine data.",
    ],
    approach:
      "We start with one line or one process, connect the data that already exists, and build dashboards and integrations that can be extended across the plant.",
    offerings: [
      "Connected manufacturing software",
      "Industrial dashboards",
      "Production monitoring",
      "Machine and ERP data integration",
      "Digital Twin integration",
      "AI-enabled industrial applications",
    ],
    benefits: [
      "Measured, not estimated, production data.",
      "A link between the shop floor and the office.",
      "Step-by-step adoption without disrupting production.",
    ],
    process: deliveryProcess,
    cta: "Discuss Your Digital Twin Project",
    enquiry: "digital_twin",
    related: ["digital-twin-development", "iot-industrial-integration", "erp-development"],
  },
  {
    slug: "iot-industrial-integration",
    category: "transformation",
    name: "IoT and Industrial Integration",
    h1: "IoT Software and Industrial System Integration",
    metaTitle: "IoT Software Development and Industrial Integration in India",
    metaDescription:
      "IoT data ingestion, sensor monitoring, device dashboards and industrial data platforms using MQTT, OPC UA, Modbus TCP and REST, by Manima.",
    summary: "Sensor data ingestion, device dashboards and industrial data platforms.",
    intro:
      "Sensors and controllers produce data continuously. We build the software that receives it reliably, stores it sensibly and turns it into monitoring, alerts and reports.",
    problems: [
      "Devices from different vendors use different protocols.",
      "Data is stored locally and lost or overwritten.",
      "There is no alerting when readings go out of range.",
    ],
    approach:
      "We choose protocols based on the actual equipment, latency needs and network, typically REST, MQTT, OPC UA or Modbus TCP through an approved gateway, and build ingestion, time-series storage and dashboards on top.",
    offerings: [
      "IoT data ingestion",
      "Device management dashboards",
      "Sensor monitoring and alerts",
      "API integrations",
      "Industrial data platforms",
      "Real-time software applications",
    ],
    benefits: [
      "Reliable, timestamped data from the field.",
      "Alerts before small issues become stoppages.",
      "Data available to ERP, BI and AI systems.",
    ],
    process: deliveryProcess,
    cta: "Discuss Your Digital Twin Project",
    enquiry: "digital_twin",
    related: ["digital-twin-development", "industry-4-0", "api-integration"],
  },
  {
    slug: "business-automation",
    category: "transformation",
    name: "Business Automation",
    h1: "Business Automation That Removes Repetitive Work",
    metaTitle: "Business Process Automation Company in Hyderabad",
    metaDescription:
      "Excel, document, email, reporting, CRM and ERP automation, n8n workflows and AI-assisted automation, by Manima AI-Tech Solutions.",
    summary: "Excel, document, email, reporting and n8n workflow automation.",
    intro:
      "Many hours each week go into copying data, preparing the same reports and sending the same emails. We automate that work so your team can focus on decisions and customers.",
    problems: [
      "Weekly reports are rebuilt by hand in Excel.",
      "Documents are generated by copy and paste.",
      "Data moves between systems by email attachment.",
    ],
    approach:
      "We document the current process, automate the reliable parts with scripts or workflow tools such as n8n, add AI where it genuinely helps, and keep a human check where judgement is needed.",
    offerings: [
      "Excel automation",
      "Document automation",
      "Email automation",
      "Reporting automation",
      "CRM and ERP automation",
      "Employee workflows",
      "n8n workflow automation",
      "AI-assisted automation",
    ],
    benefits: [
      "Fewer manual errors.",
      "Reports ready on schedule.",
      "Processes documented and repeatable.",
    ],
    process: deliveryProcess,
    cta: "Automate Your Business Operations",
    enquiry: "general",
    related: ["api-integration", "ai-agents", "crm-development"],
  },
  {
    slug: "api-integration",
    category: "transformation",
    name: "API and System Integration",
    h1: "API Development and System Integration",
    metaTitle: "API Integration Services in India",
    metaDescription:
      "REST APIs, webhooks, ERP, CRM and payment integrations, industrial platform and legacy software integration, by Manima AI-Tech Solutions.",
    summary: "REST APIs, webhooks, ERP, CRM, payment and legacy integrations.",
    intro:
      "Most businesses run several systems that do not talk to each other. We build the APIs and integrations that connect them reliably.",
    problems: [
      "The same data is entered into two or three systems.",
      "A legacy application has no API.",
      "Integrations break silently and nobody notices.",
    ],
    approach:
      "We design documented APIs, build integrations with retries and logging, and monitor them so failures are visible and recoverable.",
    offerings: [
      "REST APIs",
      "Webhooks",
      "ERP integrations",
      "CRM integrations",
      "Payment integrations",
      "Third-party application integrations",
      "Industrial platform integrations",
      "Legacy software integration",
    ],
    benefits: [
      "Data entered once.",
      "Documented, versioned interfaces.",
      "Visible, recoverable failures.",
    ],
    process: deliveryProcess,
    cta: "Discuss Your Software Requirements",
    enquiry: "general",
    related: ["custom-software-development", "business-automation", "cloud-devops"],
  },
  {
    slug: "cloud-devops",
    category: "cloud",
    name: "Cloud and DevOps",
    h1: "Cloud Engineering, DevOps and Application Maintenance",
    metaTitle: "Cloud and DevOps Services in Hyderabad",
    metaDescription:
      "AWS and cloud deployment, Docker, CI/CD pipelines, monitoring, cloud migration, hosting and maintenance, by Manima AI-Tech Solutions.",
    summary: "Cloud deployment, Docker, CI/CD, monitoring and maintenance.",
    intro:
      "Software needs a reliable home. We set up cloud infrastructure, automated deployments and monitoring, and maintain applications after launch.",
    problems: [
      "Deployments are manual and risky.",
      "There are no backups, or nobody has tested restoring them.",
      "Hosting costs have grown without review.",
    ],
    approach:
      "We containerise applications, automate build and release pipelines, add monitoring and backups, and right-size infrastructure to the workload.",
    offerings: [
      "AWS and cloud deployment",
      "Docker containerisation",
      "CI/CD pipelines",
      "Infrastructure automation",
      "Application monitoring",
      "Cloud migration",
      "Hosting and application maintenance",
    ],
    benefits: [
      "Repeatable, low-risk releases.",
      "Tested backups and recovery.",
      "Infrastructure costs matched to use.",
    ],
    process: deliveryProcess,
    cta: "Discuss Your Software Requirements",
    enquiry: "general",
    related: ["api-integration", "custom-software-development", "website-development"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
export const servicesIn = (c: ServiceCategory) => services.filter((s) => s.category === c);

// Mega menu groupings (labels per specification section 17)
export const megaMenu: { label: string; items: { label: string; href: string }[] }[] = [
  {
    label: "Software Engineering",
    items: [
      { label: "Custom Software Development", href: "/services/custom-software-development" },
      { label: "Website Development", href: "/services/website-development" },
      { label: "E-commerce Development", href: "/services/ecommerce-development" },
      { label: "Mobile Application Development", href: "/services/mobile-app-development" },
      { label: "ERP Development", href: "/services/erp-development" },
      { label: "CRM Development", href: "/services/crm-development" },
    ],
  },
  {
    label: "Artificial Intelligence",
    items: [
      { label: "AI/ML Development", href: "/services/ai-ml-development" },
      { label: "Generative AI", href: "/services/generative-ai" },
      { label: "AI Chatbot Development", href: "/services/ai-chatbot-development" },
      { label: "AI Agents", href: "/services/ai-agents" },
      { label: "AI Voice Agents", href: "/services/ai-voice-agents" },
    ],
  },
  {
    label: "Digital Transformation",
    items: [
      { label: "Digital Twin Technology", href: "/services/digital-twin-development" },
      { label: "Industry 4.0", href: "/services/industry-4-0" },
      { label: "IoT and Industrial Integration", href: "/services/iot-industrial-integration" },
      { label: "Business Automation", href: "/services/business-automation" },
      { label: "API and System Integration", href: "/services/api-integration" },
    ],
  },
  {
    label: "Cloud and Infrastructure",
    items: [
      { label: "Cloud Engineering", href: "/services/cloud-devops" },
      { label: "DevOps", href: "/services/cloud-devops" },
      { label: "Application Maintenance", href: "/services/cloud-devops" },
    ],
  },
];
