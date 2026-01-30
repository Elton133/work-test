'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import ReusableHero from '../../components/ReusableHero'
import NewsletterSignup from '../../components/Newsletter'
import { imageURL } from '../../../../lib/blog-services'
import type { StrapiBlog, StrapiListResponse, FormattedBlog } from '../../../../lib/types'
import { ArrowRight } from 'lucide-react'

interface BlogClientPageProps {
  blogs: StrapiListResponse<StrapiBlog> | StrapiBlog[];
}

export default function BlogClientPage({ blogs }: BlogClientPageProps) {
  const [selectedCategory, setSelectedCategory] = useState("All")

  const blogItems: StrapiBlog[] = Array.isArray(blogs)
    ? blogs
    : blogs && Array.isArray(blogs.data)
    ? blogs.data
    : []

  // Format Strapi response into your UI structure with safe fallbacks
    const formattedBlogs: FormattedBlog[] = blogItems.map((item: StrapiBlog) => {
    const categoryName = item.category?.name || 'General'

    const coverUrl = imageURL(item.coverImage) || '/placeholder.svg'

    return {
      id: item.id,
      slug: item.slug || '',
      title: item.title || 'Untitled',
      description: item.excerpt || '',
      category: categoryName,
      image: coverUrl,
      readTime: item.readTime || '5 min read',
      date: item.publishedAt || item.createdAt || null,
      featured: item.featured || false,
    }
  })

  const categories: string[] = [
    'All',
    ...Array.from(new Set(formattedBlogs.map((b) => b.category).filter(Boolean))),
  ]

const featuredPost = formattedBlogs.find((post) => post.featured) ?? null;

// Get the rest of the posts excluding the featured one
const otherPosts = formattedBlogs.filter((post) => !post.featured);

// Posts to display based on selected category (excluding featured)
const visiblePosts = selectedCategory === "All"
  ? otherPosts
  : otherPosts.filter((post) => post.category === selectedCategory)


  return (
    <main className="min-h-screen">
      <div className="relative">
        <ReusableHero 
          title="Event Planning Insights &"
          bluetitle="Tips"
          subtitle="Expert advice, industry trends, and practical guides to help you create unforgettable events"
          background='bg-linear-to-br from-[#600FD7] to-[#9CD7FF]'
        />

        {featuredPost && (
          <section className="px-4 md:px-8 lg:px-12 pb-12 max-w-6xl mx-auto relative -mt-20 rounded-xl">
            <div className="grid md:grid-cols-2 gap-8 items-center bg-white rounded-3xl shadow-xl">

              <div className="space-y-4 flex flex-col p-8">
                <h2 className="text-3xl md:text-4xl font-[Euclid-Circular-B-Bold]">
                  {featuredPost.title}
                </h2>

                <p className="text-lg text-muted-foreground">
                  {featuredPost.description}
                </p>

                <span className="text-sm text-gray-500">
                  {featuredPost.readTime}
                </span>

                <Link href={`/blog/${featuredPost.slug}`}>
                  <button className="bg-[#600FD7] text-white gap-2 px-6 py-2 rounded-xl hover:bg-[#600FD7]/20 hover:border hover:text-black border-[#600FD7] hover:cursor-pointer">
                    Read More →
                  </button>
                </Link>
              </div>

              <div className="overflow-hidden h-80 md:h-96 md:rounded-r-xl rounded-b-xl">
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  width={400}
                  height={400}
                  className="w-full h-full object-cover"
                />
              </div>

            </div>
          </section>
        )}
      </div>

      <section className="px-4 md:px-8 lg:px-12 py-4 max-w-7xl mx-auto">
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-xl border font-medium transition-colors hover:cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#600FD7] text-white border-[#600FD7]'
                  : 'border-purple-200 text-purple-600 hover:bg-purple-50'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="px-4 md:px-8 lg:px-12 py-6 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visiblePosts.map((post) => (
            <Link key={post.id} href={`/blog/${post.slug}`}>
              <div className="overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer h-full flex flex-col rounded-lg border border-gray-100">
                <div className="relative h-48 overflow-hidden">
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#9CD7FF] text-black px-3 py-1 rounded-lg text-sm font-medium">
                      {post.category}
                    </span>
                  </div>

                  <Image
                    src={post.image}
                    alt={post.title}
                    width={400}
                    height={300}
                    className="w-full h-full object-cover hover:scale-105 transition-transform"
                  />
                </div>

                <div className="p-4 flex-1 flex flex-col">
                  <h3 className="font-bold text-lg text-foreground mb-2 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-gray-600 text-sm flex items-start gap-2 flex-1">
                    <span className="flex-1">{post.description}</span>
                    <ArrowRight size={26} className="shrink-0 mt-0.5" />
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <NewsletterSignup />
    </main>
  )
}
