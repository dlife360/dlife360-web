// Shared by the browser and the server, so both apply the same rules.
import { z } from "zod";
import * as o from "./options";

const text = (label: string, max = 120) => z.string().trim().min(1, `Enter ${label}`).max(max, `Keep this under ${max} characters`);
const optional = (max = 200) => z.string().trim().max(max, `Keep this under ${max} characters`);
const choice = (list: string[], message = "Choose one") => z.string({ error: message }).refine((v) => list.includes(v), message);
const many = (list: string[], message = "Pick at least one") => z.array(z.string().refine((v) => list.includes(v), message), { error: message }).min(1, message);
const email = z.string().trim().max(160).pipe(z.email("Enter a valid email address"));
const phone = z.string().trim().regex(/^[0-9 ]{7,14}$/, "Enter a valid mobile number, digits only");
const agree = z.boolean().refine((v) => v, "Please tick this to continue");
const url = (label: string) =>
  z.string().trim().max(200).regex(/^(https?:\/\/)?[^\s/$.?#][^\s]*\.[^\s]{2,}$/i, `Enter ${label}, for example https://example.com`);

export const briefSteps = [
  z
    .object({
      services: many(o.services, "Pick at least one service"),
      industry: choice(o.industries, "Choose your industry"),
      goal: choice(o.goals),
      title: text("a project title", 50),
      description: optional(1000),
      agencyBefore: choice(o.agencyBefore),
      budget: choice(o.monthlyBudgets),
      duration: choice(o.durations),
      start: choice(o.startDates),
      location: z.string(),
      anyLocation: z.boolean(),
      language: choice(o.briefLanguages),
      preferredAgency: optional(80),
    })
    .superRefine((v, ctx) => {
      if (!v.anyLocation && !(o.districtOptions as string[]).includes(v.location))
        ctx.addIssue({ code: "custom", path: ["location"], message: "Choose a location, or tick that it doesn't matter" });
    }),
  z.object({
    fullName: text("your full name"),
    company: text("your company or brand name"),
    role: choice(o.roles, "Choose your role"),
    website: z.union([z.literal(""), url("your website")]),
    email,
    dialCode: choice(o.dialCodes),
    phone,
    whatsappSame: z.boolean(),
    contactMethods: many(o.contactMethods),
    bestTime: z.union([z.literal(""), choice(o.contactTimes)]).nullable(),
    consent: agree,
  }),
] as const;

export const listingSteps = [
  z.object({
    name: text("your agency name"),
    website: url("your website"),
    district: choice(o.districtOptions, "Choose a district"),
    founded: z.string().trim().regex(/^(19|20)\d{2}$/, "Enter a four digit year").refine((v) => Number(v) <= new Date().getFullYear(), "That year is in the future"),
    teamSize: choice(o.teamSizes),
    description: text("a short description", 300),
    alreadyListed: z.boolean().optional(),
    listedAs: optional(120).optional(),
  }),
  z
    .object({
      primaryService: choice(o.services, "Choose your main service"),
      otherServices: z.array(choice(o.services)).max(4, "Pick up to 4 more"),
      industries: many(o.industries, "Pick at least one industry"),
      projectBudget: choice(o.projectBudgets),
      languages: many(o.agencyLanguages, "Pick at least one language"),
    })
    .superRefine((v, ctx) => {
      if (v.otherServices.includes(v.primaryService))
        ctx.addIssue({ code: "custom", path: ["otherServices"], message: "Your primary service is already counted" });
    }),
  // Work and proof is optional. If someone starts a reference, they finish it (name and a way to reach them).
  z
    .object({
      portfolio: z.union([z.literal(""), url("a portfolio link")]),
      ref1Name: optional(120),
      ref1Contact: optional(120),
      ref2Name: optional(120),
      ref2Contact: optional(120),
    })
    .superRefine((v, ctx) => {
      for (const n of ["ref1", "ref2"] as const) {
        const name = v[`${n}Name`].trim();
        const contact = v[`${n}Contact`].trim();
        if (name && !contact) ctx.addIssue({ code: "custom", path: [`${n}Contact`], message: "Add a phone number or email, or clear the name" });
        if (contact && !name) ctx.addIssue({ code: "custom", path: [`${n}Name`], message: "Add a name and company, or clear the contact" });
      }
    }),
  z.object({
    contactName: text("your full name"),
    contactRole: text("your role", 80),
    workEmail: email,
    dialCode: choice(o.dialCodes),
    whatsapp: phone,
    plan: z.enum(["free", "verified"], { error: "Choose a plan" }),
    consent: agree,
  }),
] as const;

export const contactSchema = z.object({
  fullName: text("your full name"),
  email,
  iam: choice(o.contactRoles),
  message: text("a message", 2000),
});

export const contributeSchema = z.object({
  email,
  firstName: text("your first name", 60),
  lastName: text("your last name", 60),
  company: text("your company name", 120),
  consent: agree,
});

export type BriefValues = z.infer<(typeof briefSteps)[0]> & z.infer<(typeof briefSteps)[1]>;
export type ListingValues = z.infer<(typeof listingSteps)[0]> & z.infer<(typeof listingSteps)[1]> & z.infer<(typeof listingSteps)[2]> & z.infer<(typeof listingSteps)[3]>;
export type ContactValues = z.infer<typeof contactSchema>;
export type ContributeValues = z.infer<typeof contributeSchema>;
