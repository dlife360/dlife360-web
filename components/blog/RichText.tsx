import Link from "next/link";
import type { ReactNode } from "react";

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

/** Article text can hold links written as [words](/path). Site paths become in-app links, web addresses open in a new tab. */
export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    out.push(text.slice(last, m.index));
    const [, label, href] = m;
    const cls = "font-medium text-purple underline underline-offset-2";
    out.push(
      href.startsWith("/") ? (
        <Link key={m.index} href={href} className={cls}>{label}</Link>
      ) : (
        <a key={m.index} href={href} target="_blank" rel="noopener noreferrer nofollow" className={cls}>{label}</a>
      ),
    );
    last = m.index + m[0].length;
  }
  out.push(text.slice(last));
  return <>{out}</>;
}

/** The same text with the link syntax removed, for search-engine data. */
export const plainText = (text: string) => text.replace(LINK, "$1");

const BOX = "☐ ";

export function List({ items }: { items: string[] }) {
  const checklist = items.every((t) => t.startsWith(BOX));
  return (
    <ul className={`flex flex-col gap-2 text-[16px] leading-7 text-muted lg:text-[17px] ${checklist ? "" : "list-disc pl-6 marker:text-purple"}`}>
      {items.map((t) => (
        <li key={t} className={checklist ? "flex gap-3" : ""}>
          {checklist && <span aria-hidden className="mt-2 size-4 shrink-0 rounded border border-line bg-white" />}
          <span><Inline text={checklist ? t.slice(BOX.length) : t} /></span>
        </li>
      ))}
    </ul>
  );
}

/** A real table from tablet width up. On phones each row becomes a small card, so no column is ever cut off. */
export function DataTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <>
      <div className="hidden overflow-x-auto rounded-2xl bg-white md:block">
        <table className="t-small w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-line bg-purple-10">
              {head.map((h) => <th key={h} scope="col" className="px-4 py-3 font-semibold text-dark">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-line last:border-0">
                {r.map((c, j) => (j === 0
                  ? <th key={j} scope="row" className="px-4 py-3 align-top font-medium text-dark">{c}</th>
                  : <td key={j} className="px-4 py-3 align-top text-muted"><Inline text={c} /></td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="flex flex-col gap-3 md:hidden">
        {rows.map((r, i) => (
          <li key={i} className="rounded-2xl bg-white p-4">
            <p className="font-semibold text-dark">{r[0]}</p>
            <dl className="mt-2 flex flex-col gap-2">
              {r.slice(1).map((c, j) => (
                <div key={j} className="t-small">
                  <dt className="font-medium text-dark">{head[j + 1]}</dt>
                  <dd className="text-muted"><Inline text={c} /></dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
    </>
  );
}
