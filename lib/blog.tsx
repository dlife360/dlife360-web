import { BlogListing } from "@/components/blog/BlogListing";
import type { CardPost } from "@/components/blog/PostCard";
import { posts, type Post } from "@/content/posts";
import { media } from "./media";

export const BLOG_PAGE_SIZE = 8;
export const withArt = (p: Post): CardPost => ({ ...p, art: p.image ? media(p.image) : null });

const lead = posts[0];
const listed = posts.filter((p) => p !== lead);
export const blogPages = Math.max(1, Math.ceil(listed.length / BLOG_PAGE_SIZE));

export function BlogPageView({ page }: { page: number }) {
  return (
    <section className="bg-grey py-8 lg:py-10">
      <div className="wrap pb-(--header-gap)">
        <BlogListing
          heading={
            <div className="flex flex-col gap-2">
              <h1 className="t-section">Trending brand news{page > 1 && <span className="sr-only">, page {page}</span>}</h1>
              <p className="t-lead text-muted">What&apos;s moving brands, marketing and growth in Kerala right now.</p>
            </div>
          }
          featured={page === 1 ? posts.filter((p) => p.featured).map(withArt) : []}
          pagePosts={listed.slice((page - 1) * BLOG_PAGE_SIZE, page * BLOG_PAGE_SIZE).map(withArt)}
          allPosts={posts.map(withArt)}
          page={page}
          pages={blogPages}
        />
      </div>
    </section>
  );
}
