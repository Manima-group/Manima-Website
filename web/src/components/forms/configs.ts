import type { Section } from "./LeadForm";
import { AI_SERVICES, BUDGETS, CHATBOT_SERVICES, INDUSTRY_OPTIONS, PRODUCT_OPTIONS, SERVICE_OPTIONS, TIMELINES, TWIN_SERVICES } from "@/lib/forms";

const contact = (withCompany = true, required = true): Section => ({
  title: "Your details",
  fields: [
    { name: "name", label: "Full name", type: "text", required, half: true, autoComplete: "name" },
    ...(withCompany ? [{ name: "company", label: "Company or organisation", type: "text" as const, half: true, autoComplete: "organization" }] : []),
    ...(withCompany ? [{ name: "designation", label: "Designation", type: "text" as const, half: true, autoComplete: "organization-title" }] : []),
    { name: "email", label: "Business email", type: "email", half: true, autoComplete: "email", hint: "Email or phone is required." },
    { name: "phone", label: "Phone or WhatsApp", type: "tel", half: true, autoComplete: "tel" },
  ],
});

export const quickSections: Section[] = [
  {
    fields: [
      { name: "name", label: "Name", type: "text", required: true, half: true, autoComplete: "name" },
      { name: "service_interest", label: "Service interest", type: "select", options: SERVICE_OPTIONS, required: true, half: true },
      { name: "email", label: "Email", type: "email", half: true, autoComplete: "email" },
      { name: "phone", label: "Phone or WhatsApp", type: "tel", half: true, autoComplete: "tel" },
      { name: "requirement", label: "Briefly, what do you need?", type: "textarea", required: true },
    ],
  },
];

const twinFields: Section = {
  title: "Digital Twin and industrial details",
  description: "All technical fields are optional. Fill in what you know; we will work out the rest together.",
  fields: [
    { name: "asset_type", label: "Type of physical asset or machine", type: "text", half: true },
    { name: "machine_count", label: "Number of machines", type: "number", half: true },
    { name: "existing_sensors", label: "Existing sensors", type: "text", half: true },
    { name: "plc_scada", label: "Existing PLC or SCADA systems", type: "text", half: true },
    { name: "protocols", label: "Available communication protocols", type: "text", half: true, placeholder: "e.g. OPC UA, MQTT, Modbus TCP" },
    { name: "available_apis", label: "Available APIs", type: "text", half: true },
    { name: "simulation_env", label: "Existing 3D or simulation environment", type: "text", half: true, placeholder: "e.g. Unity, Unreal Engine, none" },
    { name: "historical_data", label: "Historical data availability", type: "select", options: ["Yes, structured", "Yes, partial", "No", "Not sure"], half: true },
    { name: "realtime_needs", label: "Real-time monitoring requirements", type: "textarea" },
    { name: "control_mode", label: "Monitoring or control", type: "radio", options: ["Read-only monitoring", "Approved control required", "Not sure"] },
  ],
};

const aiFields: Section = {
  title: "AI project details",
  description: "Optional, but helpful.",
  fields: [
    { name: "ai_use_case", label: "AI use case", type: "textarea" },
    { name: "available_data", label: "Available data", type: "text", half: true, placeholder: "e.g. 3 years of sales records" },
    { name: "data_format", label: "Data format", type: "text", half: true, placeholder: "e.g. Excel, SQL database, PDFs" },
    { name: "existing_models", label: "Existing models or AI tools", type: "text", half: true },
    { name: "expected_outcome", label: "Expected accuracy or business outcome", type: "text", half: true },
  ],
};

const chatbotFields: Section = {
  title: "Chatbot details",
  description: "Optional, but helpful.",
  fields: [
    { name: "channels", label: "Website or communication channels", type: "text", half: true, placeholder: "e.g. website, WhatsApp" },
    { name: "knowledge_base", label: "Knowledge base availability", type: "select", options: ["Documents ready", "Partly available", "Not yet"], half: true },
    { name: "expected_conversations", label: "Expected conversations per month", type: "text", half: true },
    { name: "languages", label: "Required languages", type: "text", half: true, placeholder: "e.g. English, Telugu, Hindi" },
    { name: "crm_integration", label: "CRM integration", type: "text", half: true },
    { name: "handoff", label: "Human handoff requirements", type: "text", half: true },
  ],
};

const projectBasics = (serviceDefault = true): Section => ({
  title: "Your project",
  fields: [
    ...(serviceDefault ? [{ name: "service_interest", label: "Required service", type: "select" as const, options: SERVICE_OPTIONS, required: true, half: true }] : []),
    { name: "industry", label: "Industry", type: "select", options: INDUSTRY_OPTIONS, half: true },
    { name: "requirement", label: "Business problem", type: "textarea", required: true, hint: "What is not working today, and what would you like to change?" },
    { name: "existing_software", label: "Existing software", type: "text", half: true },
    { name: "expected_users", label: "Expected users", type: "text", half: true },
    { name: "expected_features", label: "Expected features", type: "textarea" },
    { name: "integrations", label: "Integration requirements", type: "text" },
  ],
});

const budget: Section = {
  title: "Budget and timeline",
  description: "Optional. Helps us suggest a suitable phase one.",
  fields: [
    { name: "budget", label: "Budget range", type: "select", options: BUDGETS, half: true },
    { name: "timeline", label: "Expected timeline", type: "select", options: TIMELINES, half: true },
  ],
};

export const requirementSections: Section[] = [
  contact(),
  projectBasics(),
  { ...aiFields, showIf: (v) => AI_SERVICES.includes(v.service_interest) },
  { ...chatbotFields, showIf: (v) => CHATBOT_SERVICES.includes(v.service_interest) },
  { ...twinFields, showIf: (v) => TWIN_SERVICES.includes(v.service_interest) },
  budget,
];

export const digitalTwinSections: Section[] = [
  {
    title: "Organisation and contact",
    fields: [
      { name: "company", label: "Organisation name", type: "text", required: true, half: true, autoComplete: "organization" },
      { name: "industry", label: "Industry", type: "select", options: INDUSTRY_OPTIONS, half: true },
      { name: "name", label: "Contact person", type: "text", required: true, half: true, autoComplete: "name" },
      { name: "designation", label: "Designation", type: "text", half: true },
      { name: "email", label: "Business email", type: "email", half: true, autoComplete: "email" },
      { name: "phone", label: "Contact number", type: "tel", half: true, autoComplete: "tel" },
      { name: "requirement", label: "What would you like the digital twin to do?", type: "textarea", required: true },
      { name: "integrations", label: "Integration requirements", type: "text" },
    ],
  },
  twinFields,
  budget,
];

export const consultationSections: Section[] = [
  contact(),
  {
    title: "Consultation",
    fields: [
      { name: "service_interest", label: "Topic", type: "select", options: SERVICE_OPTIONS, required: true, half: true },
      { name: "meeting_mode", label: "Preferred mode", type: "select", options: ["Video call", "Phone call", "In person (Hyderabad)"], half: true },
      { name: "preferred_date", label: "Preferred date", type: "date", half: true },
      { name: "preferred_time", label: "Preferred time", type: "select", options: ["Morning (10–12)", "Afternoon (12–3)", "Late afternoon (3–6)"], half: true },
      { name: "requirement", label: "What would you like to discuss?", type: "textarea", required: true },
    ],
  },
];

export const demoSections: Section[] = [
  contact(),
  {
    title: "Demo",
    fields: [
      { name: "product_interest", label: "Product", type: "select", options: PRODUCT_OPTIONS, required: true, half: true },
      { name: "industry", label: "Industry", type: "select", options: INDUSTRY_OPTIONS, half: true },
      { name: "preferred_date", label: "Preferred date", type: "date", half: true },
      { name: "expected_users", label: "Number of users or branches", type: "text", half: true },
      { name: "requirement", label: "What would you like to see in the demo?", type: "textarea", required: true },
    ],
  },
];

export const trainingSections: Section[] = [
  {
    title: "Institution and contact",
    fields: [
      { name: "training_type", label: "Training type", type: "radio", options: ["Corporate", "College", "Workshop"], required: true },
      { name: "company", label: "Company or institution", type: "text", required: true, half: true, autoComplete: "organization" },
      { name: "department", label: "Department", type: "text", half: true },
      { name: "name", label: "Contact person", type: "text", required: true, half: true, autoComplete: "name" },
      { name: "designation", label: "Designation", type: "text", half: true },
      { name: "email", label: "Email", type: "email", half: true, autoComplete: "email" },
      { name: "phone", label: "Phone", type: "tel", half: true, autoComplete: "tel" },
    ],
  },
  {
    title: "Programme",
    fields: [
      { name: "participants", label: "Number of participants", type: "number", half: true },
      { name: "preferred_topic", label: "Preferred topic", type: "text", required: true, half: true },
      { name: "training_mode", label: "Mode", type: "select", options: ["On-site", "Online", "Hybrid"], half: true },
      { name: "preferred_date", label: "Preferred date", type: "date", half: true },
      { name: "requirement", label: "Objectives", type: "textarea", required: true, hint: "What should participants be able to do after the training?" },
    ],
  },
];
