// Every image the design uses. Drop a file named <key>.<ext> into public/images and rebuild.
// `node` is the Figma node to export.
type Item = { ext: "svg" | "png" | "jpg"; width: number; height: number; alt: string; node: string; where: string };

const item = (ext: Item["ext"], width: number, height: number, node: string, where: string, alt: string): Item => ({
  ext, width, height, node, where, alt,
});

export const MEDIA = {
  "hero-desk": item("png", 1066, 754, "1:760", "Home hero", "Illustration of a person at a desk working on a laptop"),
  "news-business": item("jpg", 1600, 1066, "1:937", "Home and blog, lead stories", "A person in a navy suit buttoning their jacket in front of a staircase"),
  "news-starbucks": item("jpg", 1600, 1067, "I83:2965;83:2934", "Home, second small story", "Round Starbucks sign mounted on a brick wall"),
  "news-laptop": item("jpg", 816, 544, "83:2934", "Home, first small story", "Close-up of a backlit laptop keyboard in the dark"),

  "problem-options": item("png", 654, 830, "1:174", "Home, problem and solution, state 1", "Illustration of a person holding verified agency profiles"),
  "problem-referrals": item("png", 1176, 480, "1:2904", "Home, problem and solution, state 2", "Illustration of a person matching a requirements sheet to an agency"),
  "problem-compare": item("png", 1176, 480, "1:2916", "Home, problem and solution, state 3", "Illustration of a person comparing two agency scorecards"),
  "problem-fit": item("png", 1176, 480, "1:2928", "Home, problem and solution, state 4", "Illustration of two people shaking hands"),

  "process-1": item("svg", 112, 94, "1:824", "Home, process step 1", "Clipboard checklist illustration"),
  "process-2": item("svg", 112, 94, "1:832", "Home, process step 2", "Document under a magnifying glass illustration"),
  "process-3": item("svg", 112, 94, "1:840", "Home, process step 3", "Two puzzle pieces illustration"),
  "process-4": item("svg", 112, 94, "1:848", "Home, process step 4", "Two profile cards illustration"),
  "process-5": item("svg", 112, 94, "1:856", "Home, process step 5", "Rocket illustration"),

  "path-self-serve": item("svg", 109, 96, "1:902", "Home, self-serve card", "Folded map and compass illustration"),
  "path-guided": item("svg", 91, 96, "1:918", "Home, guided concierge card", "Folder of agency profiles illustration"),

  "agency-shortlist": item("png", 624, 440, "17:1640", "Agency profile, sidebar card", "Illustration of a person holding two shortlisted agency profiles"),

  "brands-hero": item("png", 1040, 1040, "127:3868", "For brands, hero", "Illustration of a person holding a brief and pointing at a shortlist of two agencies"),
  "brands-why-1": item("png", 640, 360, "131:4339", "For brands, why card 1", "Illustration of a person checking a verified agency profile"),
  "brands-why-2": item("png", 640, 360, "131:4340", "For brands, why card 2", "Illustration of a person holding two agency profiles"),
  "brands-why-3": item("png", 640, 360, "131:4341", "For brands, why card 3", "Illustration of a person waving while holding a mug"),
  "brands-step-1": item("png", 640, 360, "131:4342", "For brands, step 1", "Illustration of a person holding a project brief"),
  "brands-step-2": item("png", 640, 360, "131:4343", "For brands, step 2", "Illustration of a person explaining a match"),
  "brands-step-3": item("png", 640, 360, "131:4344", "For brands, step 3", "Illustration of a person presenting a shortlist"),

  "agencies-hero": item("png", 1040, 1040, "127:3523", "For agencies, hero", "Illustration of a person holding up a verified agency profile card"),
  "agencies-get-1": item("png", 640, 360, "131:4333", "For agencies, benefit 1", "Illustration of a person holding a verified profile page"),
  "agencies-get-2": item("png", 640, 360, "131:4334", "For agencies, benefit 2", "Illustration of a person receiving a matching brief"),
  "agencies-get-3": item("png", 640, 360, "131:4335", "For agencies, benefit 3", "Illustration of a person with a map pin and a palm tree"),
  "agencies-step-1": item("png", 640, 360, "131:4336", "For agencies, step 1", "Illustration of a person holding an application card"),
  "agencies-step-2": item("png", 640, 360, "131:4337", "For agencies, step 2", "Illustration of a person reviewing a checked document"),
  "agencies-step-3": item("png", 640, 360, "131:4338", "For agencies, step 3", "Illustration of a person holding two incoming briefs"),

  "about-hero": item("png", 906, 680, "134:5063", "About, hero", "Illustration of a person holding a magnifying glass with a tick"),
  "about-principles": item("png", 1160, 1040, "39:1981", "About, principles", "Illustration of a person holding a vetted agency checklist"),
  "review-anoop": item("jpg", 192, 192, "39:2018", "About, client review photo", "Portrait of Anoop KN"),
} satisfies Record<string, Item>;

export type MediaKey = keyof typeof MEDIA;
