"use client";

import { useState } from "react";
import { Card, CardContent } from "../../lib/components/ui/card";
import { Search, Star, MapPin, Filter, Heart, Grid3x3, List } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import CompareVendorsModal from "../../components/modals/CompareVendorsModal";

const vendors = [
  {
    id: 1,
    name: "Bella Cakes",
    initials: "BC",
    bgColor: "#ebdcff",
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    categories: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
    verified: true,
  },
  {
    id: 2,
    name: "Bella Cakes",
    initials: "BC",
    bgColor: "#ebdcff",
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    categories: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
    verified: true,
  },
  {
    id: 3,
    name: "Bella Cakes",
    initials: "BC",
    bgColor: "#ebdcff",
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    categories: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
    verified: true,
  },
  {
    id: 4,
    name: "Bella Cakes",
    initials: "BC",
    bgColor: "#ebdcff",
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    categories: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
    verified: true,
  },
  {
    id: 5,
    name: "Royal Decorations",
    initials: "RD",
    bgColor: "#dcf2ff",
    rating: 3.8,
    reviewCount: 8,
    location: "Teshie",
    description: "Custom cakes and desserts that taste as good as they look",
    categories: ["Wedding Receptions", "Corporate Events"],
    verified: true,
  },
  {
    id: 6,
    name: "Bella Cakes",
    initials: "BC",
    bgColor: "#ebdcff",
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    categories: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
    verified: true,
  },
  {
    id: 7,
    name: "Bella Cakes",
    initials: "BC",
    bgColor: "#ebdcff",
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    categories: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
    verified: true,
  },
  {
    id: 8,
    name: "Bloom Events",
    initials: "BE",
    bgColor: "#fbffdc",
    rating: 4.8,
    reviewCount: 12,
    location: "East Legon",
    description: "Custom cakes and desserts that taste as good as they look",
    categories: ["Surprise Parties", "Event Decor", "Bachelorette Party"],
    verified: true,
  },
];

export default function CustomerHomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedVendors, setSelectedVendors] = useState<number[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const handleVendorToggle = (vendorId: number) => {
    setSelectedVendors((prev) => {
      if (prev.includes(vendorId)) {
        return prev.filter((id) => id !== vendorId);
      } else if (prev.length < 3) {
        return [...prev, vendorId];
      }
      return prev;
    });
  };

  const handleCompareClick = () => {
    if (selectedVendors.length > 0) {
      setIsCompareModalOpen(true);
    }
  };

  const selectedVendorData = vendors.filter((v) => selectedVendors.includes(v.id));

  return (
    <div className="flex-1 bg-[#fefefe] min-h-screen">
      {/* Hero Section with Search */}
      <div className="bg-gradient-to-r from-[#050a30] via-[#600fd7] to-[#9cd7ff] mb-6 lg:mb-8 -mx-4 lg:-mx-8 px-4 lg:px-8 py-8 lg:py-[33px]">
        <h1 className="text-[20px] lg:text-[24px] font-medium text-white mb-4 lg:mb-[33px] text-center">
          Browse our curated collection of top-rated event vendors
        </h1>
        <div className="bg-[#f5f5f5] border border-[#9cd7ff] rounded-[20px] shadow-[0px_5px_4px_0px_rgba(0,0,0,0.16)] h-[38px] flex items-center gap-2 px-4 max-w-full">
          <Search className="w-[18px] h-[18px] text-[#979797]" />
          <input
            type="text"
            placeholder="Search vendors or categories"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent text-[14px] text-black outline-none placeholder:text-[#979797]"
          />
        </div>
      </div>

      {/* Category Menu */}
      <div className="mb-6 lg:mb-8 overflow-x-auto pb-2 -mx-4 px-4 lg:mx-0 lg:px-0">
        <div className="flex gap-2 lg:gap-4 justify-center lg:justify-start">
          {["All Categories", "Venue", "Photgrapher", "Caterer", "Rentals", "Decor"].map((category) => (
            <button
              key={category}
              className={`px-4 lg:px-[25px]  rounded-[12px] h-[35px] text-[12px] lg:text-[14px] font-medium transition-colors whitespace-nowrap hover:cursor-pointer ${
                category === "All Categories"
                  ? "bg-[#050a30] text-white"
                  : "border border-[#050a30] text-[#050a30] hover:bg-[#050a30] hover:text-white"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* View Mode and Compare Button */}
      <div className="flex items-center justify-between mb-6 lg:mb-8">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2 rounded-[8px] ${
              viewMode === "grid"
                ? "bg-[#171717] text-white"
                : "bg-white border border-[#d4d4d4] text-black"
            }`}
          >
            <Grid3x3 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2 rounded-[8px] ${
              viewMode === "list"
                ? "bg-[#171717] text-white"
                : "bg-white border border-[#d4d4d4] text-black"
            }`}
          >
            <List className="w-4 h-4" />
          </button>
          <button className="p-2 border border-[#d4d4d4] rounded-[8px] hover:bg-gray-50">
            <Filter className="w-4 h-4 text-black" />
          </button>
        </div>
        {selectedVendors.length > 0 && (
          <button
            onClick={handleCompareClick}
            className="bg-[#050a30] text-white px-5 py-2 rounded-[8px] text-[16px] font-medium hover:bg-[#0a1440] transition"
          >
            Compare Vendors ({selectedVendors.length}/3)
          </button>
        )}
      </div>

      {/* Vendor Cards Grid */}
      <div className={`grid gap-4 lg:gap-[40px] ${
        viewMode === "grid"
          ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
          : "grid-cols-1"
      }`}>
        {vendors.map((vendor) => (
          <div
            key={vendor.id}
            className="bg-white border border-[#e7e7e7] rounded-[12px] overflow-hidden hover:shadow-lg transition-shadow relative"
          >
            {/* Checkbox for comparison */}
            <div className="absolute top-3 left-3 z-10">
              <input
                type="checkbox"
                checked={selectedVendors.includes(vendor.id)}
                onChange={() => handleVendorToggle(vendor.id)}
                disabled={!selectedVendors.includes(vendor.id) && selectedVendors.length >= 3}
                className="w-5 h-5 rounded-[3px] cursor-pointer accent-[#600fd7] disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            {/* Vendor Image/Initials */}
            <Link href={`/customers-portal/vendors/${vendor.id}`}>
              <div
                className="relative h-[188px] flex items-center justify-center cursor-pointer"
                style={{ backgroundColor: vendor.bgColor }}
              >
                {vendor.verified && (
                  <div className="absolute top-2 right-2 lg:top-[8px] lg:right-[8px] w-[20px] h-[20px] lg:w-[25px] lg:h-[25px] bg-[#050a30] rounded-full flex items-center justify-center">
                    <span className="text-[8px] lg:text-[10px] text-white">✓</span>
                  </div>
                )}
                <span className="text-[50px] lg:text-[64px] font-normal text-black">
                  {vendor.initials}
                </span>
              </div>
            </Link>

            {/* Vendor Info */}
            <div className="p-3 lg:p-[12px]">
              <div className="flex items-center justify-between mb-2 lg:mb-[11px]">
                <Link href={`/customers-portal/vendors/${vendor.id}`}>
                  <h3 className="text-[16px] lg:text-[18px] font-normal text-black hover:text-[#600fd7] transition">
                    {vendor.name}
                  </h3>
                </Link>
                <button className="text-[#600fd7] hover:text-[#4B0BAE]">
                  <Heart className="w-4 h-4 lg:w-[18px] lg:h-[18px]" />
                </button>
              </div>

              <div className="flex items-center gap-2 lg:gap-[12px] mb-2 lg:mb-[11px]">
                <div className="flex items-center gap-1 lg:gap-[5px]">
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 lg:w-[15px] lg:h-[15px] ${
                          i < Math.floor(vendor.rating)
                            ? "text-yellow-400 fill-yellow-400"
                            : "text-[#7a7a7a]"
                        }`}
                        fill={i < Math.floor(vendor.rating) ? "currentColor" : "none"}
                      />
                    ))}
                  </div>
                  <span className="text-[12px] lg:text-[13px] font-medium text-black">
                    {vendor.rating}
                  </span>
                  <span className="text-[11px] lg:text-[12px] font-normal text-[#7a7a7a]">
                    ({vendor.reviewCount})
                  </span>
                </div>
                <div className="flex items-center gap-1 lg:gap-[4px]">
                  <MapPin className="w-3 h-3 lg:w-[16px] lg:h-[17px] text-[#7a7a7a]" />
                  <span className="text-[11px] lg:text-[12px] font-normal text-[#7a7a7a]">
                    {vendor.location}
                  </span>
                </div>
              </div>

              <p className="text-[10px] lg:text-[10px] font-normal text-[#4a4a4a] leading-[15px] mb-2 lg:mb-[11px] line-clamp-2">
                {vendor.description}
              </p>

              <div className="flex flex-wrap gap-1 lg:gap-[7px]">
                {vendor.categories.slice(0, 3).map((category, idx) => (
                  <span
                    key={idx}
                    className="border-[0.5px] border-[#050a30] rounded-[7px] px-1.5 lg:px-[5px] py-0.5 lg:py-[4px] text-[8px] font-normal text-[#050a30]"
                  >
                    {category}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Compare Vendors Modal */}
      <CompareVendorsModal
        isOpen={isCompareModalOpen}
        onClose={() => setIsCompareModalOpen(false)}
        vendors={selectedVendorData}
      />
    </div>
  );
}

