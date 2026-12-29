import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Carousel } from "@/components/Carousel";
import { Cover } from "@/components/blog/Cover";
import { Art } from "@/components/ui/Art";
import { Avatar } from "@/components/ui/Avatar";
import { DataTable, Inline, List, plainText } from "@/components/blog/RichText";
import { Toc } from "@/components/blog/Toc";
import { ShareButton } from "@/components/ShareButton";
import { formatDate, showDates, type Block } from "@/content/posts";
import { getPost, getPosts } from "@/lib/cms";
import { absolute, breadcrumbJsonLd, JsonLd } from "@/lib/jsonld";
import { withArt } from "@/lib/blog";
import { pageMeta } from "@/lib/seo";

export const generateStaticParams = async () => (await getPosts()).map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const meta = pageMeta({ title: post.seoTitle || post.title, description: post.seoDescription || post.excerpt, path: `/blog/${post.slug}` });
  delete meta.openGraph?.images; // opengraph-image.tsx in this folder
  delete meta.twitter?.images;
  return { ...meta, openGraph: { ...meta.openGraph, type: "article", ...(showDates && { publishedTime: post.date }), authors: [post.author.name] } };
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function Body({ block }: { block: Block }) {
  if (block.type === "quote")
    return (
      <blockquote className="rounded-2xl bg-white p-5">
        <p className="t-lead border-l-2 border-purple pl-4">“{block.text}”</p>
        {block.by && <footer className="t-small mt-3 pl-4 font-medium text-muted">{block.by}</footer>}
      </blockquote>
    );
  if (block.type === "testimonial")
    return (
      <figure className="flex flex-col gap-4 rounded-2xl bg-white p-6">
        <blockquote className="t-lead">“{block.quote}”</blockquote>
        <figcaption className="flex items-center gap-3">
          {block.photo?.src ? (
            <span className="relative size-12 shrink-0 overflow-hidden rounded-full"><Art media={block.photo} fill fit="cover" sizes="48px" className="!rounded-full" /></span>
          ) : (
            <Avatar name={block.name} size="md" />
          )}
          <span className="leading-5"><span className="block font-semibold">{block.name}</span><span className="t-small text-muted">{block.role}</span></span>
        </figcaption>
      </figure>
    );
  if (block.type === "list") return <List items={block.items} />;
  if (block.type === "table") return <DataTable head={block.head} rows={block.rows} />;
  if (block.type === "image")
    return <div role="img" aria-label={block.alt} className="aspect-[720/300] rounded-2xl" style={{ background: `linear-gradient(160deg, ${block.gradient[0]}, ${block.gradient[1]})` }} />;
  return <p className="text-[16px] leading-7 text-muted lg:text-[17px]"><Inline text={block.text} /></p>;
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const author = post.author;
  const posts = await getPosts();
  const art = withArt(post).art;
  const index = posts.indexOf(post);
  const previous = posts[(index + 1) % posts.length];
  const next = posts[(index - 1 + posts.length) % posts.length];
  const related = posts.filter((p) => p !== post).slice(0, 6);
  const sections = post.sections ?? [{ heading: "The story", blocks: [{ type: "p" as const, text: "[Article body copy to come]" }] }];
  const toc = sections.map((s) => ({ id: slugify(s.heading), label: s.heading }));
  const path = `/blog/${post.slug}`;

  return (
    <article className="bg-grey">
      <JsonLd
        data={[
          breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title, path }]),
          {
            "@context": "https://schema.org", "@type": "BlogPosting", headline: post.title, description: post.excerpt,
            ...(showDates && { datePublished: post.date, dateModified: post.date }), mainEntityOfPage: absolute(path), image: absolute(`${path}/opengraph-image`),
            author: { "@type": post.author.name === "DLife360 team" ? "Organization" : "Person", name: author.name },
            publisher: { "@id": `${absolute()}/#organization` }, inLanguage: "en-IN",
          },
          ...(post.faqs ? [{
            "@context": "https://schema.org", "@type": "FAQPage",
            mainEntity: post.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plainText(f.a) } })),
          }] : []),
        ]}
      />
      <header className="border-b border-line pb-10 pt-2 lg:pb-16">
        <div className="wrap flex flex-col items-start gap-4">
          <nav aria-label="Breadcrumb">
            <ol className="t-small flex gap-2 text-muted">
              <li><Link href="/blog" className="inline-flex min-h-11 items-center">Blog</Link></li>
              <li aria-hidden className="flex items-center">/</li>
              <li className="flex items-center text-dark">{post.category}</li>
            </ol>
          </nav>
          <p className="t-small rounded-full bg-purple-10 px-3 py-1 font-medium text-purple">{post.category}</p>
          <h1 className="t-section max-w-[720px] !text-balance">{post.title}</h1>
          <p className="t-lead max-w-[660px] text-muted">{post.excerpt}</p>
        </div>
      </header>

      <div className="border-b border-line py-10 lg:py-16">
        <div className="wrap grid gap-8 lg:grid-cols-[minmax(0,450px)_1fr] lg:gap-24">
          <div className="flex flex-col gap-4">
            {post.intro && <h2 className="t-h3">The short version</h2>}
            {post.intro?.map((t) => <p key={t} className="text-muted"><Inline text={t} /></p>)}
            <dl>
              {[["Category", post.category], ...(showDates ? [["Published", formatDate(post.date, true)]] : []), ["Read time", `${post.minutes} min`], ["Author", author.name]].map(([k, v]) => (
                <div key={k} className="t-small flex justify-between gap-4 border-b border-line py-3">
                  <dt className="font-semibold">{k}</dt><dd className="text-muted">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative order-first aspect-[3/2] overflow-hidden rounded-(--card-radius) lg:order-none lg:aspect-auto lg:min-h-[420px]">
            <Cover art={art} gradient={post.gradient} sizes="(min-width: 1024px) 650px, 100vw" preload />
          </div>
        </div>
      </div>

      <div className="border-b border-line py-10 lg:py-16">
        <div className="wrap grid gap-8 lg:grid-cols-[280px_minmax(0,720px)] lg:gap-24">
          <Toc items={toc} targetId="article-body" minutes={post.minutes} />
          <div className="flex min-w-0 flex-col gap-10">
            <div id="article-body" className="flex flex-col gap-10">
              {sections.map((s) => (
                <section key={s.heading} id={slugify(s.heading)} className="flex flex-col gap-4">
                  <h2 className="t-h3">{s.heading}</h2>
                  {s.blocks.map((b, i) => <Body key={i} block={b} />)}
                </section>
              ))}
              {post.faqs && (
                <section id="faq" className="flex flex-col gap-4">
                  <h2 className="t-h3">Frequently asked questions</h2>
                  <dl className="flex flex-col gap-4">
                    {post.faqs.map((f) => (
                      <div key={f.q}><dt className="font-semibold">{f.q}</dt><dd className="mt-1 text-muted"><Inline text={f.a} /></dd></div>
                    ))}
                  </dl>
                </section>
              )}
            </div>
            <footer className="flex flex-col gap-5 border-t border-line pt-6">
              <div className="flex flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
                <div className="flex flex-col items-center gap-2 md:flex-row md:gap-3">
                  {author.photo?.src ? (
                    <span className="relative size-12 shrink-0 overflow-hidden rounded-full"><Art media={{ ...author.photo, alt: "" }} fill fit="cover" sizes="48px" className="!rounded-full" /></span>
                  ) : (
                    <span aria-hidden className="flex size-12 items-center justify-center rounded-full bg-dark font-semibold text-white">{author.initial}</span>
                  )}
                  <p className="leading-5"><span className="block font-semibold">{author.name}</span><span className="t-small text-muted">{author.role}</span></p>
                </div>
                <div className="flex gap-3">
                  <ShareButton path={path} title={post.title} label="Share" className="bg-white" />
                </div>
              </div>
              {(author.bio || author.link) && (
                <div className="flex flex-col items-center gap-1 text-center md:items-start md:text-left">
                  {author.bio && <p className="text-muted">{author.bio}</p>}
                  {author.link && (
                    <a href={author.link} target="_blank" rel="nofollow noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 break-all text-blue">
                      {author.link.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}<ArrowUpRight className="size-4" aria-hidden />
                    </a>
                  )}
                </div>
              )}
              {posts.length > 1 && <nav aria-label="More articles" className="grid gap-3 md:grid-cols-2">
                <Link href={`/blog/${previous.slug}`} className="flex flex-col items-center gap-1 rounded-2xl bg-white px-5 py-4 text-center md:items-start md:text-left">
                  <span className="t-small flex items-center gap-1 text-muted"><ArrowLeft className="size-3.5" aria-hidden />Previous article</span>
                  <span className="font-medium">{previous.title}</span>
                </Link>
                <Link href={`/blog/${next.slug}`} className="flex flex-col items-center gap-1 rounded-2xl bg-white px-5 py-4 text-center md:items-end md:text-right">
                  <span className="t-small flex items-center gap-1 text-muted">Next article<ArrowRight className="size-3.5" aria-hidden /></span>
                  <span className="font-medium">{next.title}</span>
                </Link>
              </nav>}
            </footer>
          </div>
        </div>
      </div>

      {related.length > 0 && <section className="section">
        <div className="wrap">
          <Carousel
            label="Related articles"
            header={
              <div className="flex flex-col items-center gap-1 md:flex-row md:gap-6">
                <h2 className="whitespace-nowrap text-center text-[clamp(18px,5.4vw,22px)] font-semibold tracking-[-0.045em] md:text-[28px] lg:text-[40px] lg:leading-[48px]">Other articles you might like</h2>
                <Link href="/blog" className="inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full px-4 font-medium text-purple md:bg-white md:px-5 md:text-dark">All articles<ArrowRight className="size-4" aria-hidden /></Link>
              </div>
            }
          >
            {related.map((p) => (
              <li key={p.slug} className="relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-card">
                <div className="relative h-[160px] shrink-0"><Cover art={withArt(p).art?.src ? withArt(p).art : null} gradient={p.gradient} sizes="296px" /></div>
                <div className="flex flex-1 flex-col items-center gap-1.5 p-4 text-center">
                  <h3 className="font-semibold leading-6"><Link href={`/blog/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link></h3>
                  <p className="t-small text-muted">{p.teaser}</p>
                </div>
              </li>
            ))}
          </Carousel>
        </div>
      </section>}
    </article>
  );
}
