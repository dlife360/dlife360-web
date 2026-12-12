import { BlogListing } from "@/components/blog/BlogListing";
import type { CardPost } from "@/components/blog/PostCard";
import type { Post } from "@/content/posts";
import { getCopy, getPosts } from "./cms";
import { media } from "./media";

export const BLOG_PAGE_SIZE = 8;
export const withArt = (p: Post): CardPost => ({ ...p, art: p.cover ?? (p.image ? media(p.image) : null) });

/** Number of listing pages: the lead story is shown on its own, the rest are paged. */
export const blogPageCount = (posts: Post[]) => Math.max(1, Math.ceil((posts.length - 1) / BLOG_PAGE_SIZE));

export async function BlogPageView({ page }: { page: number }) {
  const [posts, copy] = await Promise.all([getPosts(), getCopy("blogCopy")]);
  const lead = posts[0];
  const listed = posts.filter((p) => p !== lead);
  const blogPages = blogPageCount(posts);
  return (
    <section className="bg-grey py-8 lg:py-10">
      <div className="wrap pb-(--header-gap)">
        <BlogListing
          heading={
            <div className="flex flex-col gap-2">
              <h1 className="t-section">{copy.title}{page > 1 && <span className="sr-only">, page {page}</span>}</h1>
              <p className="t-lead text-muted">{copy.lead}</p>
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
