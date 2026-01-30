"use client"

import { useEffect, useMemo, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { getRelatedBlogs, imageURL } from "../../../../lib/blog-services"
import type { StrapiBlog } from "../../../../lib/types"
import richTextToHtml from "../../../../lib/rich-text-to-html"

function stripHtml(html: string) {
  return html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim()
}

export default function RelatedSidebar({
  categoryId,
  categoryName,
  excludeId,
}: {
  categoryId?: number | null
  categoryName?: string | null
  excludeId?: number | string | null
}) {
  const [items, setItems] = useState<StrapiBlog[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      if (!categoryId) {
        setItems([])
        setLoading(false)
        return
      }
      try {
        setLoading(true)
        const rel = await getRelatedBlogs(categoryId, Number(excludeId ?? 0))
        setItems(rel ?? [])
      } catch (e) {
        console.error("Failed to load related blogs", e)
        setItems([])
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [categoryId, excludeId])

  const formatted = useMemo(
    () =>
      (items || []).map((item) => {
        const image = imageURL(item.coverImage) || "/placeholder.svg"
        const content = item.content ?? []
        const excerpt = item.excerpt || (content ? stripHtml(String(richTextToHtml(content))).slice(0, 120) : "")
        return {
          id: item.id,
          slug: item.slug,
          title: item.title ?? "Untitled",
          image,
          excerpt,
        }
      }),
    [items]
  )

  if (loading) return null
  if (!formatted.length) return null

  return (
    <aside className="sticky top-24">
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
        <h3 className="text-xl font-[Euclid-Circular-B-Bold] mb-4">More in {categoryName || "this category"}</h3>
        <div className="space-y-4">
          {formatted.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`} className="block group">
              <div className="flex gap-3">
                <div className="relative w-24 h-16 rounded-md overflow-hidden bg-gray-100 shrink-0">
                  <Image src={post.image} alt={post.title} fill className="object-cover group-hover:scale-105 transition-transform" />
                </div>
                <div className="min-w-0 flex-1">
                  <h4 className="text-sm font-semibold line-clamp-2 group-hover:underline">{post.title}</h4>
                  {post.excerpt && (
                    <p className="text-xs text-gray-600 line-clamp-2 mt-1">{post.excerpt}</p>
                  )}
                </div>
                <ArrowRight size={18} className="text-gray-400 group-hover:text-black mt-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </aside>
  )
}
