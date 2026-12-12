import type { StructureResolver } from "sanity/structure";
import { singletonTypes } from "./schemaTypes";

const single = (S: Parameters<StructureResolver>[0], id: string, title: string) =>
  S.listItem().title(title).id(id).child(S.document().schemaType(id).documentId(id));

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Pages")
            .items([
              single(S, "homeCopy", "Home page"),
              single(S, "aboutPage", "About page"),
              single(S, "agenciesCopy", "Agency directory"),
              single(S, "forBrandsCopy", "For brands"),
              single(S, "forAgenciesCopy", "For agencies"),
              single(S, "blogCopy", "Blog page"),
              single(S, "contactCopy", "Contact"),
              single(S, "contributeCopy", "Write for us"),
              single(S, "getMatchedCopy", "Get matched"),
              single(S, "listAgencyCopy", "List your agency"),
              single(S, "privacyPage", "Privacy policy"),
              single(S, "termsPage", "Terms and conditions"),
              S.divider(),
              S.documentTypeListItem("page").title("New pages"),
            ]),
        ),
      S.divider(),
      ...S.documentTypeListItems().filter((item) => !singletonTypes.includes(item.getId() ?? "") && item.getId() !== "page"),
    ]);
