"use client";

import { useState } from "react";
import CategoryMenu from "./components/CategoryMenu";
import VendorCard from "./components/VendorCard";
import ViewControls from "./components/ViewControls";
import { Search } from "lucide-react";

// Mock vendor data - replace with actual API call
const mockVendors = [
  {
    id: 1,
    name: "Bella Cakes",
    initials: "BC",
    verified: true,
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    services: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
    bgColor: "bg-[#ebdcff]",
  },
  {
    id: 2,
    name: "Bella Cakes",
    initials: "BC",
    verified: true,
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    services: ["Event Catering", "Wedding Cakes", "Custom Desserts", "Surprise Parties", "Bachelorette Party"],
    bgColor: "bg-[#ebdcff]",
  },
  {
    id: 3,
    name: "Bella Cakes",
    initials: "BC",
    verified: true,
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    services: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
    bgColor: "bg-[#ebdcff]",
  },
  {
    id: 4,
    name: "Bella Cakes",
    initials: "BC",
    verified: true,
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    services: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
    bgColor: "bg-[#ebdcff]",
  },
  {
    id: 5,
    name: "Royal Decorations",
    initials: "RD",
    verified: true,
    rating: 3.8,
    reviewCount: 8,
    location: "Teshie",
    description: "Custom cakes and desserts that taste as good as they look",
    services: ["Wedding Cakes", "Custom Desserts"],
    bgColor: "bg-[#dcf2ff]",
  },
  {
    id: 6,
    name: "Bella Cakes",
    initials: "BC",
    verified: true,
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    services: ["Event Catering", "Wedding Cakes", "Custom Desserts", "Event Catering"],
    bgColor: "bg-[#ebdcff]",
  },
  {
    id: 7,
    name: "Bella Cakes",
    initials: "BC",
    verified: true,
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    services: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
    bgColor: "bg-[#ebdcff]",
  },
  {
    id: 8,
    name: "Bella Cakes",
    initials: "BC",
    verified: true,
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    services: ["Wedding Cakes", "Custom Desserts", "Event Catering", "Surprise Parties", "Event Decor", "Bachelorette Party"],
    bgColor: "bg-[#ebdcff]",
  },
  {
    id: 9,
    name: "Bloom Events",
    initials: "BE",
    verified: true,
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    services: ["Surprise Parties", "Event Decor", "Bachelorette Party"],
    bgColor: "bg-[#fbffdc]",
  },
];

export default function VendorsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  return (
    <div className="min-h-screen bg-[#fefefe]">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-[#050A30] via-[#600FD7] to-[#9CD7FF] py-28 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-2xl md:text-3xl font-medium text-white">
            Browse our curated collection of top-rated event vendors
          </h1>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl mx-auto">
            <div className="bg-[#f5f5f5] border border-[#9cd7ff] rounded-[20px] shadow-[0px_5px_4px_0px_rgba(0,0,0,0.16)] flex items-center gap-3 px-4 py-2.5">
              <Search className="w-[18px] h-[18px] text-[#979797]" />
              <input
                type="text"
                placeholder="Search vendors or categories"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent text-[#979797] text-sm outline-none placeholder:text-[#979797]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Menu */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <CategoryMenu
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />
      </div>

      {/* View Controls */}
      <div className="max-w-7xl mx-auto px-4 pb-6 flex justify-end">
        <ViewControls viewMode={viewMode} onViewModeChange={setViewMode} />
      </div>

      {/* Vendor Cards Grid */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className={`grid gap-10 ${
          viewMode === "grid" 
            ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" 
            : "grid-cols-1"
        }`}>
          {mockVendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} viewMode={viewMode} />
          ))}
        </div>
      </div>
    </div>
  );
}

