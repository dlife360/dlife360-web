import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { cmsTags, tagForType } from "@/lib/cms";

// Called by a Sanity webhook whenever a document is published, edited or deleted.
// Set SANITY_REVALIDATE_SECRET, and give the webhook the same value as an "x-revalidate-secret" header
// (or as ?secret= on the URL). Projection for the webhook body: {_type}
const same = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));

export async function POST(request: Request) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  const given = request.headers.get("x-revalidate-secret") ?? new URL(request.url).searchParams.get("secret") ?? "";
  if (!secret || !same(given, secret)) return Response.json({ message: "Unauthorized" }, { status: 401 });

  const body = (await request.json().catch(() => null)) as { _type?: string } | null;
  const type = tagForType(body?._type);
  const known = (cmsTags as readonly string[]).includes(type ?? "");
  // An author's name appears on articles, so author edits refresh articles too. Unknown types refresh everything.
  const tags = !known ? [...cmsTags] : type === "author" ? ["author", "post"] : [type!];
  for (const tag of tags) revalidateTag(tag, "max");
  return Response.json({ revalidated: tags });
}
