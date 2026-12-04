import { categories } from "@/content/categories";
import { districts } from "@/content/districts";

export const services = categories.map((c) => c.name);
export const districtOptions = [...districts];
// Dropdown contents are not shown in the design; confirm these with the client.
export const industries = ["Real estate", "Healthcare", "Retail", "Education", "Hospitality", "F&B", "Technology", "Manufacturing", "Professional services", "Other"];
export const roles = ["Founder or owner", "Marketing head", "Marketing manager", "Operations", "Other"];
export const dialCodes = ["+91", "+971", "+968", "+966", "+974"];
export const briefLanguages = ["English", "Malayalam", "Hindi", "Tamil"];

export const goals = ["More leads or enquiries", "Launch a new business or product", "More online sales", "App installs", "Brand awareness", "Other"];
export const agencyBefore = ["Yes, currently working with one", "Yes, in the past", "No, this is our first time"];
export const monthlyBudgets = ["Under ₹25,000", "₹25,000 – 50,000", "₹50,000 – 1 lakh", "₹1 – 2.5 lakh", "₹2.5 – 5 lakh", "₹5 lakh+", "Not sure yet"];
export const durations = ["Less than 1 month", "1–3 months", "3–6 months", "More than 6 months / ongoing", "I need help defining this"];
export const startDates = ["Immediately", "Within a month", "In 1–3 months", "Just exploring"];
export const contactMethods = ["WhatsApp", "Phone call", "Email"];
export const contactTimes = ["Morning (9am–12pm)", "Afternoon (12–4pm)", "Evening (4–7pm)", "Anytime"];

export const teamSizes = ["1 to 5", "6 to 15", "16 to 50", "50+"];
export const projectBudgets = ["Under ₹50k", "₹50k to ₹2L", "₹2L to ₹5L", "₹5L+"];
export const agencyLanguages = ["Malayalam", "English", "Hindi", "Tamil"];
export const contactRoles = ["Brand", "Agency", "Other"];
