"use client";

import { Star, MapPin, CheckCircle2, Heart,LucideVerified } from "lucide-react";
import { cn } from "../../../../lib/lib/utils";
import Link from "next/link";
import Image from "next/image";

interface Vendor {
  id: number;
  name: string;
  initials: string;
  verified: boolean;
  rating: number;
  reviewCount: number;
  location: string;
  description: string;
  services: string[];
  bgColor: string;
}

interface VendorCardProps {
  vendor: Vendor;
  viewMode: "grid" | "list";
}

export default function VendorCard({ vendor, viewMode }: VendorCardProps) {
  // Map initials to image paths
  const getImagePath = (initials: string) => {
    const mapping: { [key: string]: string } = {
      "RD": "/rd.png",
      "BC": "/bc.png",
      "BE": "/be.png",
    };
    return mapping[initials] || "/bc.png"; // Default to bc.png if not found
  };

  return (
    <Link href={`/vendors/${vendor.id}`}>
      <div
        className={cn(
          "bg-white border border-[#e7e7e7] rounded-xl overflow-hidden hover:shadow-lg transition-shadow cursor-pointer",
          viewMode === "grid" ? "h-[387px]" : "h-auto"
        )}
      >
        {/* Logo/Image Section with padding */}
        <div className="relative h-[188px] bg-[#f5f5f5] p-4">
          <div className="relative w-full h-full rounded-lg overflow-hidden">
            <Image
              src={getImagePath(vendor.initials)}
              alt={vendor.name}
              fill
              className="object-cover"
            />
          </div>
          {vendor.verified && (
            <div className="absolute top-6 right-6">
              <LucideVerified className="w-[25px] h-[25px] text-[#050A30]" fill="#ffffff" />
            </div>
          )}
        </div>

        {/* Content Section */}
        <div className="p-3 space-y-2.5">
          {/* Name with Heart Icon */}
          <div className="flex items-center gap-2 h-[22px]">
            <Heart className="w-[18px] h-[18px] text-red-500 fill-red-500 shrink-0" />
            <h3 className="text-lg font-normal text-black leading-none">{vendor.name}</h3>
          </div>

          {/* Rating and Location */}
          <div className="flex items-center gap-3 h-4">
            <div className="flex items-center gap-1">
              <Star className="w-[15px] h-[14px] fill-yellow-400 text-yellow-400" />
              <span className="text-[13px] text-black font-medium leading-none">{vendor.rating}</span>
              <span className="text-[12px] text-[#7a7a7a] leading-none">({vendor.reviewCount})</span>
            </div>
            <div className="flex items-center gap-1 text-[#7a7a7a]">
              <MapPin className="w-4 h-[17px]" />
              <span className="text-[12px] leading-none">{vendor.location}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-[10px] leading-[15px] text-[#4a4a4a] h-[30px] line-clamp-2">
            {vendor.description}
          </p>

          {/* Services Tags */}
          <div className="flex flex-wrap gap-2">
            {vendor.services.map((service, index) => (
              <span
                key={index}
                className="border-[#050A30] border border-solid rounded-[7px] px-2 py-1 text-[8px] leading-[15px] text-[#050A30] text-center whitespace-nowrap"
                style={{ borderWidth: '0.5px' }}
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}

