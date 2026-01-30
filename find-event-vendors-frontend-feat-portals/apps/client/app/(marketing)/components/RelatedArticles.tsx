import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getBlogs, imageURL } from "../../../lib/blog-services";
import type { StrapiBlog } from "../../../lib/types";
import richTextToHtml from "../../../lib/rich-text-to-html";

function stripHtml(html: string) {
  return html.replace(/<[^>]+>/g, "");
}

type RelatedPost = {
  id: number | string;
  slug: string;
  title: string;
  category: string | null;
  image: string;
  excerpt: string;
};

export default async function RelatedArticles({ excludeId }: { excludeId?: number | string }) {
  const res = await getBlogs();
  const items: StrapiBlog[] = res?.data ?? [];

  const formatted: RelatedPost[] = items
    .map((item) => {
      const id = item.id;
      const slug = item.slug ?? "";
      const title = item.title ?? "Untitled";

      const categoryName: string | null = item.category?.name ?? null;

      const image = imageURL(item.coverImage) || "/placeholder.svg";

      const content = item.content ?? "";
      const excerpt =
        item.excerpt ||
        (content ? stripHtml(String(richTextToHtml(content))).slice(0, 140) : "") ||
        "";

      return { id, slug, title, category: categoryName, image, excerpt };
    })
    .filter(Boolean);

  const pool: RelatedPost[] = formatted.filter((f) => String(f.id) !== String(excludeId));

  // Shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = pool[i]!;
    pool[i] = pool[j]!;
    pool[j] = tmp;
  }

  const selected = pool.slice(0, 3);

  if (selected.length === 0) return null;

  return (
    <section className="w-full py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="md:text-5xl text-3xl font-[Euclid-Circular-B-Bold] text-start mb-12">
          Related Articles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {selected.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <div className="bg-white rounded-lg overflow-hidden hover:shadow-lg transition-shadow cursor-pointer shadow-sm h-full flex flex-col relative">
                <div className="absolute top-4 left-4 z-10">
                  <span className="bg-[#9CD7FF] text-black text-xs font-semibold px-3 py-1 rounded-full">
                    {post.category}
                  </span>
                </div>

                <div className="aspect-video bg-gray-200 overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                    width={400}
                    height={225}
                  />
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
                  <p className="text-gray-600 text-sm flex items-start gap-2">
                    <span className="flex-1">{post.excerpt}</span>
                    <ArrowRight size={26} className="shrink-0 mt-0.5" />
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
