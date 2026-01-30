"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Search } from "lucide-react"

interface HeroWithSearchProps {
  title: string
  subtitle?: string
  suggestions?: string[]
  onSearch?: (query: string) => void
}

const HeroWithSearch = ({
  title,
  subtitle,
  suggestions = [],
  onSearch
}: HeroWithSearchProps) => {
  const [searchQuery, setSearchQuery] = useState("")
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const filteredSuggestions = suggestions.filter((item) =>
    item.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value
    setSearchQuery(query)
    setIsOpen(query.length > 0)
    onSearch?.(query)
  }

  const handleSelect = (value: string) => {
    setSearchQuery(value)
    setIsOpen(false)
    onSearch?.(value)
  }

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  return (
    <section className="relative bg-gradient-to-r from-purple-600 via-purple-500 to-blue-400 py-16 md:py-24">
      <div className="max-w-6xl mx-auto px-4">
        <h1 className="text-4xl md:text-5xl font-bold text-white text-center mb-8">
          {title}
        </h1>

        {subtitle && (
          <p className="text-lg md:text-xl text-blue-50 text-center mb-8">
            {subtitle}
          </p>
        )}

        {/* SEARCH */}
        <div ref={containerRef} className="relative max-w-2xl mx-auto">
          <div className="flex items-center gap-3 bg-white rounded-full px-4 py-3 shadow-lg">
            <Search className="w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search for articles..."
              value={searchQuery}
              onChange={handleSearch}
              onFocus={() => searchQuery && setIsOpen(true)}
              className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-400"
            />
          </div>

          {/* DROPDOWN */}
          {isOpen && filteredSuggestions.length > 0 && (
            <div className="absolute top-full mt-1 w-full bg-white rounded-2xl shadow-xl overflow-hidden z-50">
              <ul className="divide-y">
                {filteredSuggestions.slice(0, 6).map((item) => (
                  <li
                    key={item}
                    onClick={() => handleSelect(item)}
                    className="px-5 py-3 cursor-pointer hover:bg-gray-100 text-gray-700"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default HeroWithSearch
