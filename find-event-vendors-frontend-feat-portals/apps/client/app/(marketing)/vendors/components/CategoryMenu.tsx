"use client";

import { cn } from "../../../../lib/lib/utils";

const categories = [
  "All Categories",
  "Venue",
  "Photographer",
  "Caterer",
  "Rentals",
  "Decor",
  "DJ",
];

interface CategoryMenuProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export default function CategoryMenu({
  selectedCategory,
  onCategoryChange,
}: CategoryMenuProps) {
  return (
    <div className="flex flex-wrap gap-4 justify-center">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={cn(
            "px-6 py-2.5 rounded-xl text-sm font-medium transition-all capitalize min-w-[120px]",
            selectedCategory === category
              ? "bg-[#050A30] text-white"
              : "border border-[#050A30] text-[#050A30] hover:bg-[#050A30]/5"
          )}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

