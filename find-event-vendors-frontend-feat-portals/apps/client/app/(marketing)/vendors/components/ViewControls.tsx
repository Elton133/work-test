"use client";

import { Grid3x3, List, Filter } from "lucide-react";
import { cn } from "../../../../lib/lib/utils";

interface ViewControlsProps {
  viewMode: "grid" | "list";
  onViewModeChange: (mode: "grid" | "list") => void;
}

export default function ViewControls({
  viewMode,
  onViewModeChange,
}: ViewControlsProps) {
  return (
    <div className="flex items-center gap-4">
      {/* Grid View Button */}
      <button
        onClick={() => onViewModeChange("grid")}
        className={cn(
          "w-9 h-9 flex items-center justify-center rounded-lg transition-colors",
          viewMode === "grid"
            ? "bg-[#050A30] text-white"
            : "bg-white border border-[#e7e7e7] text-[#050A30] hover:bg-gray-50"
        )}
        aria-label="Grid view"
      >
        <Grid3x3 className="w-4 h-4" />
      </button>

      {/* List View Button */}
      <button
        onClick={() => onViewModeChange("list")}
        className={cn(
          "w-9 h-9 flex items-center justify-center rounded-lg transition-colors",
          viewMode === "list"
            ? "bg-[#050A30] text-white"
            : "bg-white border border-[#e7e7e7] text-[#050A30] hover:bg-gray-50"
        )}
        aria-label="List view"
      >
        <List className="w-4 h-4" />
      </button>

      {/* Filter Button */}
      <button
        className="w-[37px] h-9 flex items-center justify-center rounded-lg bg-white border border-[#e7e7e7] text-[#050A30] hover:bg-gray-50 transition-colors"
        aria-label="Filter"
      >
        <Filter className="w-4 h-4" />
      </button>
    </div>
  );
}

