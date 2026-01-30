"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import HeroWithSearch from "./components/herowithsearch"
import {
  MessageCircle,
  Lock,
  User,
  MessageSquare,
  TrendingUp,
  AlertCircle
} from "lucide-react"

interface FAQCategory {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  href: string
}

const categories: FAQCategory[] = [
  {
    id: "general",
    title: "General",
    description: "Learn more about finding vendors or customers, and managing your account",
    icon: <MessageCircle className="w-8 h-8" />,
    href: "/faqs/general"
  },
  {
    id: "policies",
    title: "Policies",
    description: "Learn more about our policies, terms of service, and privacy guidelines",
    icon: <Lock className="w-8 h-8" />,
    href: "/faqs/policies"
  },
  {
    id: "my-account",
    title: "My Account",
    description: "Get help managing your profile, settings, and account preferences",
    icon: <User className="w-8 h-8" />,
    href: "/faqs/my-account"
  },
  {
    id: "feedback",
    title: "Feedback",
    description: "Share your feedback and suggestions to help us improve",
    icon: <MessageSquare className="w-8 h-8" />,
    href: "/faqs/feedback"
  },
  {
    id: "sales",
    title: "Sales",
    description: "Learn about pricing, billing, and sales-related inquiries",
    icon: <TrendingUp className="w-8 h-8" />,
    href: "/faqs/sales"
  },
  {
    id: "troubleshooting",
    title: "Troubleshooting",
    description: "Get help resolving common issues and technical problems",
    icon: <AlertCircle className="w-8 h-8" />,
    href: "/faqs/troubleshooting"
  }
]

const FAQsClientPage = () => {
  const [searchQuery, setSearchQuery] = useState("")

  const suggestions = categories.map((c) => c.title)

  const filteredCategories = categories.filter(
    (cat) =>
      cat.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cat.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <main className="md:mt-0 mt-5">
      <HeroWithSearch
        title="Hello, How Can We Help?"
        subtitle="Search for answers or browse help topics"
        suggestions={suggestions}
        onSearch={setSearchQuery}
      />

      <section className="max-w-6xl mx-auto my-12 px-4">
        <div className="grid md:grid-cols-3 gap-6">
          {filteredCategories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group p-8 border rounded-lg hover:shadow-lg transition-all hover:border-purple-300"
            >
              <div className="flex flex-col items-center text-center gap-4">
                <div className="text-purple-600 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold">{category.title}</h3>
                <p className="text-muted-foreground text-sm">
                  {category.description}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {filteredCategories.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No categories found matching your search.
            </p>
          </div>
        )}
      </section>
    </main>
  )
}

export default FAQsClientPage
