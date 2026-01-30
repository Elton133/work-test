"use client";

import { useState } from "react";
import { Card, CardContent } from "../../../lib/components/ui/card";
import { Star, MapPin, Heart, X, Tag, Plus } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

const favourites = [
  {
    id: 1,
    name: "Bella Cakes",
    initials: "BC",
    rating: 4.8,
    reviewCount: 24,
    location: "East Legon",
    description: "Custom cakes and desserts that taste as good as they look",
    categories: ["Event Catering", "Wedding Cakes", "Custom Desserts"],
    verified: true,
    tags: ["Emily's Wedding", "Corporate Gala", "New Year Party"],
  },
  {
    id: 2,
    name: "Elite Catering",
    initials: "EC",
    rating: 4.8,
    reviewCount: 24,
    location: "East Legon",
    description: "Custom cakes and desserts that taste as good as they look",
    categories: ["Event Catering", "Wedding Cakes", "Custom Desserts"],
    verified: true,
    tags: ["Emily's Wedding", "New Year Party"],
  },
  {
    id: 3,
    name: "Moments Studio",
    initials: "MS",
    rating: 4.8,
    reviewCount: 24,
    location: "Tema",
    description: "Custom cakes and desserts that taste as good as they look",
    categories: ["Event Catering", "Wedding Cakes", "Custom Desserts"],
    verified: true,
    tags: ["Anniversary Party"],
  },
];

export default function CustomerFavouritesPage() {
  const [favouritesList, setFavouritesList] = useState(favourites);

  const handleRemove = (id: number) => {
    setFavouritesList(favouritesList.filter((fav) => fav.id !== id));
  };

  if (favouritesList.length === 0) {
    return (
      <div className="flex-1 bg-white min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="w-[64px] h-[64px] bg-[#f5f5f5] rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-[#9d9d9d]" />
          </div>
          <h2 className="text-[24px] lg:text-[28px] font-bold text-black mb-2">
            No favourites saved
          </h2>
          <p className="text-[14px] lg:text-[16px] text-[#5a5a5a] mb-6">
            Save vendors to quickly access them later
          </p>
          <Link
            href="/customers-portal"
            className="inline-block bg-[#600fd7] text-white px-6 py-2 rounded-[12px] text-[14px] font-medium hover:bg-[#4B0BAE] transition"
          >
            Browse Vendors
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white min-h-screen">
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-1 lg:mb-2">
          My Favourites ({favouritesList.length})
        </h1>
        <p className="text-[14px] lg:text-[18px] font-medium text-black">
          Manage all your favourite vendors
        </p>
      </div>

      {/* Favourites List */}
      <div className="space-y-4 lg:space-y-6">
        {favouritesList.map((favourite) => (
          <Card
            key={favourite.id}
            className="border border-[#d9d9d9] rounded-[20px] overflow-hidden"
          >
            <CardContent className="p-4 lg:p-6">
              <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
                {/* Vendor Image/Initials */}
                <div className="relative w-full lg:w-[261px] h-[188px] lg:h-[224px] bg-gradient-to-br from-[#050A30] to-[#600FD7] rounded-[12px] flex items-center justify-center shrink-0">
                  {favourite.verified && (
                    <div className="absolute top-3 right-3 w-[25px] h-[25px] bg-white rounded-full flex items-center justify-center">
                      <span className="text-[10px]">✓</span>
                    </div>
                  )}
                  <span className="text-[74px] font-normal text-white">
                    {favourite.initials}
                  </span>
                </div>

                {/* Vendor Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-[20px] lg:text-[27px] font-medium text-black">
                          {favourite.name}
                        </h3>
                        {favourite.verified && (
                          <div className="w-[18px] h-[18px] bg-[#600fd7] rounded-full flex items-center justify-center">
                            <span className="text-[10px] text-white">✓</span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-4 mb-2">
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-[#7a7a7a] fill-[#7a7a7a]" />
                          <span className="text-[14px] lg:text-[16px] font-semibold">
                            {favourite.rating}
                          </span>
                          <span className="text-[14px] lg:text-[16px] text-[#7a7a7a]">
                            ({favourite.reviewCount})
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4 text-black" />
                          <span className="text-[14px] lg:text-[16px] text-black">
                            {favourite.location}
                          </span>
                        </div>
                      </div>
                      <p className="text-[12px] lg:text-[14px] text-black mb-3 line-clamp-2">
                        {favourite.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-3">
                        {favourite.categories.map((category, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 bg-[#f5f5f5] rounded-[8px] text-[10px] lg:text-[12px] text-black"
                          >
                            {category}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Event Tags */}
                  <div className="mb-4">
                    <div className="flex items-center gap-2 mb-2">
                      <Tag className="w-4 h-4 text-black" />
                      <span className="text-[12px] lg:text-[14px] font-medium text-black">
                        Event Tags:
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {favourite.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1 bg-[#f5f5f5] rounded-[11px] text-[12px] lg:text-[14px] text-black flex items-center gap-2"
                        >
                          {tag}
                          <button className="text-[#600fd7] hover:text-[#4B0BAE]">
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                      <button className="px-3 py-1 border border-[#d9d9d9] rounded-[11px] text-[12px] lg:text-[14px] text-black hover:bg-gray-50 flex items-center gap-1">
                        <Plus className="w-3 h-3" />
                        Add Tag
                      </button>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <Link
                      href={`/customers-portal/vendors/${favourite.id}`}
                      className="px-6 py-2 bg-[#600fd7] text-white rounded-[12px] text-[14px] font-medium hover:bg-[#4B0BAE] transition"
                    >
                      View Profile
                    </Link>
                    <button
                      onClick={() => handleRemove(favourite.id)}
                      className="px-6 py-2 border border-[#d9d9d9] rounded-[12px] text-[14px] font-medium text-black hover:bg-gray-50 flex items-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

