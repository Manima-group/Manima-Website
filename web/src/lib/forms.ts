// Shared form definitions used by the website and mirrored by backend validation (api/app/schemas.py).
export const BUDGETS = ["Below ₹25,000", "₹25,000–₹1 lakh", "₹1 lakh–₹5 lakhs", "₹5 lakhs–₹15 lakhs", "Above ₹15 lakhs", "Need an estimate"];
export const TIMELINES = ["As soon as possible", "Within 1 month", "1–3 months", "3–6 months", "Flexible / exploring"];
export const SERVICE_OPTIONS = [
  "Custom Software Development",
  "Website Development",
  "E-commerce Development",
  "Mobile Application Development",
  "ERP Development",
  "CRM Development",
  "AI/ML Development",
  "Generative AI",
  "AI Chatbot Development",
  "AI Agents",
  "AI Voice Agents",
  "Digital Twin Technology",
  "Industry 4.0",
  "IoT and Industrial Integration",
  "Business Automation",
  "API and System Integration",
  "Cloud and DevOps",
  "Corporate Training",
  "College Training",
  "Not sure yet",
];
export const PRODUCT_OPTIONS = ["Kokila AI", "Manima Hub", "GYM OS", "Manima One"];
export const INDUSTRY_OPTIONS = [
  "Manufacturing", "Industrial Engineering", "Education", "Retail and E-commerce", "Healthcare", "Fitness",
  "Interior Design and Furniture", "Real Estate", "Government and Public Sector", "Small and Medium Business", "Other",
];
export const AI_SERVICES = ["AI/ML Development", "Generative AI", "AI Agents", "AI Voice Agents"];
export const CHATBOT_SERVICES = ["AI Chatbot Development"];
export const TWIN_SERVICES = ["Digital Twin Technology", "Industry 4.0", "IoT and Industrial Integration"];

export const ALLOWED_UPLOADS = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".csv", ".txt", ".png", ".jpg", ".jpeg"];
export const MAX_UPLOAD_MB = 10;
export const MAX_UPLOADS = 3;

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const PHONE_RE = /^\+?[0-9][0-9\s-]{7,16}$/;
