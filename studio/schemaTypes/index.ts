import { author } from "./author";
import { post } from "./post";
import { agency } from "./agency";
import { faq } from "./faq";
import { testimonial } from "./testimonial";
import { aboutPage } from "./aboutPage";
import { page } from "./page";
import { sectionTypes } from "./sections";
import { copyTypes, privacyPage, termsPage } from "./copyPages";

export const schemaTypes = [post, author, agency, faq, testimonial, aboutPage, ...copyTypes, privacyPage, termsPage, page, ...sectionTypes];

/** Documents there is exactly one of. They open straight to their editor and are not created from the New menu. */
export const singletonTypes = ["aboutPage", ...copyTypes.map((t) => t.name), "privacyPage", "termsPage"];
