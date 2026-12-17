// The salary survey's questions and checks, shared by the browser and the server.
import { z } from "zod";

export const surveyOptions = {
  screen: ["Yes", "No"],
  roles: [
    ["Marketing and strategy", ["Digital Marketing Executive", "Digital Marketing Manager", "Digital Marketing Head / Director", "Marketing Manager (in-house, general)", "Growth Marketer"]],
    ["SEO and content", ["SEO Executive / Specialist", "SEO Manager / Head", "Content Writer / Copywriter", "Content Strategist / Content Manager"]],
    ["Paid media", ["Performance Marketing Executive / Specialist", "Performance Marketing Manager / Head", "PPC / Google Ads Specialist", "Meta Ads / Paid Social Specialist"]],
    ["Social and creative", ["Social Media Executive / Manager", "Community Manager", "Graphic Designer", "Video Editor / Videographer", "UI/UX Designer", "Influencer Marketing Executive / Manager"]],
    ["Technical, data and automation", ["Web Developer (marketing / WordPress / Shopify)", "Email / CRM / Marketing Automation Specialist", "Analytics / Data Specialist", "Marketing Technology (MarTech) Specialist"]],
    ["Agency and client side", ["Account Manager / Client Servicing", "Business Development / Sales (digital agency)", "Project / Operations Manager"]],
    ["Other", ["Freelancer / Consultant", "Agency Owner / Founder", "Intern / Trainee", "Other (please specify)"]],
  ] as [string, string[]][],
  seniority: ["Intern", "Junior", "Mid-level", "Senior", "Lead / Manager", "Head / Director"],
  experience: ["Less than 1 year", "1–2 years", "3–5 years", "6–10 years", "11–15 years", "More than 15 years"],
  employment: ["Full-time", "Part-time", "Freelance", "Contract"],
  employer: ["Agency", "In-house (brand)", "Startup", "Self-employed / Freelance", "Own agency"],
  salary: ["Under ₹15,000", "₹15,000 – ₹25,000", "₹25,000 – ₹35,000", "₹35,000 – ₹50,000", "₹50,000 – ₹75,000", "₹75,000 – ₹1,00,000", "₹1,00,000 – ₹1,50,000", "₹1,50,000 – ₹2,50,000", "Above ₹2,50,000", "Prefer not to say"],
  bonus: ["Yes, regularly", "Sometimes", "No"],
  workDays: ["Monday to Friday", "Monday to Saturday", "All seven days"],
  district: ["Thiruvananthapuram", "Kollam", "Pathanamthitta", "Alappuzha", "Kottayam", "Idukki", "Ernakulam (Kochi)", "Thrissur", "Palakkad", "Malappuram", "Kozhikode", "Wayanad", "Kannur", "Kasaragod", "Outside Kerala (remote for a Kerala company)"],
  leave: ["Less than 10 days", "10–15 days", "16–20 days", "21–25 days", "More than 25 days"],
  mode: ["On-site", "Hybrid", "Fully remote"],
  overtime: ["Paid overtime", "Comp-off / leave", "Not compensated", "I rarely work overtime"],
  satisfaction: ["1", "2", "3", "4", "5"],
  switching: ["Yes", "Maybe", "No"],
};

export const OTHER_ROLE = "Other (please specify)";

const o = surveyOptions;
const roles = o.roles.flatMap(([, list]) => list);
const choice = (list: string[]) => z.string({ error: "Choose one" }).refine((v) => list.includes(v), "Choose one");

export const surveySteps = [
  z
    .object({
      screen: choice(o.screen).refine((v) => v !== "No", "This survey is only for people who work in digital marketing in Kerala, or for a Kerala company."),
      role: choice(roles),
      otherRole: z.string().trim().max(80, "Keep this under 80 characters"),
      seniority: choice(o.seniority),
      experience: choice(o.experience),
      employment: choice(o.employment),
      employer: choice(o.employer),
    })
    .refine((v) => v.role !== OTHER_ROLE || v.otherRole.length > 0, { path: ["otherRole"], message: "Type your role" }),
  z.object({ salary: choice(o.salary), bonus: choice(o.bonus), workDays: choice(o.workDays) }),
  z.object({
    district: choice(o.district),
    leave: choice(o.leave),
    mode: choice(o.mode),
    overtime: choice(o.overtime),
    satisfaction: choice(o.satisfaction),
    switching: choice(o.switching),
  }),
] as const;

export type SurveyValues = z.infer<(typeof surveySteps)[0]> & z.infer<(typeof surveySteps)[1]> & z.infer<(typeof surveySteps)[2]>;

export const reportEmailSchema = z.string().trim().max(160).pipe(z.email("Enter a valid email address"));
