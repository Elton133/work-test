"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

import HeroWithSearch from "../components/herowithsearch"
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "../../../../lib/components/ui/accordion"

type FAQItem = {
  question: string
  answer: string
}

type FAQCategory = {
  category: string
  items: FAQItem[]
}

const faqData: Record<string, FAQCategory> = {
  general: {
    category: "General",
    items: [
      {
        question: "How do I find vendors on Find Event Vendors?",
        answer:
          "Browse our vendor directory, filter by category and location, and contact vendors directly through our platform. You can view their profiles, portfolios, and customer reviews to make informed decisions.",
      },
      {
        question: "How do I create a vendor account?",
        answer:
          "Sign up with your email address, provide your business information, and set up your vendor profile. Once approved by our team, you can start listing your services and connecting with clients.",
      },
    ],
  },

  policies: {
    category: "Policies",
    items: [
      {
        question: "What is your refund policy?",
        answer:
          "Refunds are handled directly between customers and vendors. We recommend discussing payment terms and cancellation policies before confirming services.",
      },
    ],
  },

  // ... keep the rest of your categories exactly as-is
}

interface FAQPageProps {
  params?: Promise<{ category?: string }>
}

export default function FAQCategoryPage({ params }: FAQPageProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [categoryKey, setCategoryKey] = useState("general")

  useEffect(() => {
    Promise.resolve(params ?? Promise.resolve({ category: "general" })).then((resolved) => {
      setCategoryKey(resolved?.category ?? "general")
    })
  }, [params])

  const categoryData = faqData[categoryKey] ?? faqData.general

  const filteredItems = categoryData?.items.filter(
    (item) =>
      item.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchQuery.toLowerCase()),
  ) ?? []

  return (
    <main className="md:mt-0 mt-5">
      <HeroWithSearch
        title={`FAQs / ${categoryData?.category}`}
        onSearch={setSearchQuery}
      />

      <section className="max-w-4xl mx-auto my-12 px-4">
        <div className="mb-12">
          <h2 className="text-3xl font-bold mb-4">
            {categoryData?.category}
          </h2>

          <p className="text-muted-foreground text-lg">
            Browse commonly asked questions in the{" "}
            {categoryData?.category.toLowerCase()} category.
            <Link
              href="/contact-us"
              className="text-purple-600 hover:underline ml-1"
            >
              Contact us
            </Link>
          </p>
        </div>

        {filteredItems.length > 0 ? (
          <Accordion type="single" collapsible className="space-y-3">
            {filteredItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left hover:text-purple-600">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              No FAQs found matching your search.
            </p>
          </div>
        )}

        <div className="mt-16 pt-8 border-t border-border text-center">
          <h3 className="text-2xl font-bold mb-4">
            Browse Other Categories
          </h3>

          <div className="flex flex-wrap gap-3 justify-center">
            {Object.entries(faqData).map(([key, value]) => (
              <Link
                key={key}
                href={`/faqs/${key}`}
                className={`px-4 py-2 rounded-full border transition-all ${
                  key === categoryKey
                    ? "bg-purple-600 text-white border-purple-600"
                    : "border-border hover:border-purple-300 hover:bg-purple-50"
                }`}
              >
                {value.category}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
