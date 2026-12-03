import type { ChatLine } from "@/components/ChatMockup";

// Scripted conversations for the chat mockups. They show conversation design only and are
// labelled "Scripted demonstration" wherever they appear. Keep answers within what the
// products and services pages already say.

export const leadChat: ChatLine[] = [
  { from: "bot", text: "Hello, I'm Kokila, Manima's business assistant. What would you like to improve?" },
  { from: "user", text: "We manage gym memberships in Excel and keep missing renewals." },
  { from: "bot", text: "GYM OS, our fitness management software, tracks memberships, attendance and renewal dates. Would you like a demo, or should I note your requirements for our team?" },
  { from: "user", text: "A demo, please." },
  { from: "bot", text: "I'll need your name and a phone number or email. Our team will confirm a time with you." },
];

export const assistantChat: ChatLine[] = [
  { from: "user", text: "How many quotations are still open this week?" },
  { from: "bot", text: "Nine quotations are open. Three expire on Friday: the retail store, the clinic and the distributor." },
  { from: "user", text: "Draft a follow-up for the three expiring ones." },
  { from: "bot", text: "Done. Three draft emails are ready for your review. Nothing is sent until you approve them." },
];

export const supportChat: ChatLine[] = [
  { from: "bot", text: "Hi! Ask me about orders, delivery or returns." },
  { from: "user", text: "Where is my order? I placed it on Monday." },
  { from: "bot", text: "I can check that. Please share your order number and the phone number used at checkout." },
  { from: "user", text: "I'd rather speak to someone." },
  { from: "bot", text: "Of course. I'm passing this conversation to our support team now, so you won't need to repeat yourself." },
];

export const voiceCall: ChatLine[] = [
  { from: "bot", text: "Good morning, this is Kokila calling from the clinic about your appointment request." },
  { from: "user", text: "Yes, can I come in on Thursday evening?" },
  { from: "bot", text: "Thursday has 5:30 and 6:15 free. Which would you prefer?" },
  { from: "user", text: "6:15, please." },
  { from: "bot", text: "Booked for Thursday at 6:15. I've noted it for the clinic team to confirm." },
];
