"use client";

import { X, Star, MapPin } from "lucide-react";
import { Card, CardContent } from "../../lib/components/ui/card";

interface Vendor {
  id: number;
  name: string;
  initials: string;
  bgColor: string;
  rating: number;
  reviewCount: number;
  location: string;
  description: string;
  categories: string[];
  verified: boolean;
}

interface CompareVendorsModalProps {
  isOpen: boolean;
  onClose: () => void;
  vendors: Vendor[];
}

export default function CompareVendorsModal({
  isOpen,
  onClose,
  vendors,
}: CompareVendorsModalProps) {
  if (!isOpen) return null;

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < Math.floor(rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
            }`}
            fill={i < Math.floor(rating) ? "currentColor" : "none"}
          />
        ))}
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <Card className="bg-white rounded-[12px] w-full max-w-[822px] max-h-[90vh] overflow-y-auto">
        <CardContent className="p-4 lg:p-[32px]">
          {/* Header */}
          <div className="flex items-center justify-between mb-4 lg:mb-6">
            <h2 className="text-[20px] lg:text-[24px] font-normal text-[#171717]">
              Compare Vendors
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-black" />
            </button>
          </div>

          {/* Comparison Table */}
          <div className="border border-[#d4d4d4] rounded-[10px] overflow-hidden">
            {/* Table Header */}
            <div className="flex border-b border-[#d4d4d4]">
              <div className="bg-[#fafafa] w-[112px] lg:w-[140px] p-4 border-r border-[#d4d4d4]">
                <p className="text-[14px] lg:text-[16px] font-normal text-[#404040]">Feature</p>
              </div>
              {vendors.map((vendor) => (
                <div
                  key={vendor.id}
                  className="flex-1 p-4 border-r border-[#d4d4d4] last:border-r-0 text-center"
                >
                  <p className="text-[14px] lg:text-[16px] font-normal text-[#171717]">
                    {vendor.name}
                  </p>
                </div>
              ))}
            </div>

            {/* Image Row */}
            <div className="flex border-b border-[#e5e5e5]">
              <div className="bg-[#fafafa] w-[112px] lg:w-[140px] p-4 border-r border-[#d4d4d4]">
                <p className="text-[14px] lg:text-[16px] font-normal text-[#404040]">Image</p>
              </div>
              {vendors.map((vendor) => (
                <div
                  key={vendor.id}
                  className="flex-1 p-4 border-r border-[#e5e5e5] last:border-r-0 flex items-center justify-center"
                >
                  <div
                    className="w-[120px] lg:w-[169px] h-[100px] lg:h-[128px] rounded-lg flex items-center justify-center relative"
                    style={{ backgroundColor: vendor.bgColor }}
                  >
                    {vendor.verified && (
                      <div className="absolute top-2 right-2 w-[20px] h-[20px] lg:w-[25px] lg:h-[25px] bg-[#050a30] rounded-full flex items-center justify-center">
                        <span className="text-[8px] lg:text-[10px] text-white">✓</span>
                      </div>
                    )}
                    <span className="text-[40px] lg:text-[64px] font-normal text-black">
                      {vendor.initials}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Location Row */}
            <div className="flex border-b border-[#e5e5e5]">
              <div className="bg-[#fafafa] w-[112px] lg:w-[140px] p-4 border-r border-[#d4d4d4]">
                <p className="text-[14px] lg:text-[16px] font-normal text-[#404040]">Location</p>
              </div>
              {vendors.map((vendor) => (
                <div
                  key={vendor.id}
                  className="flex-1 p-4 border-r border-[#e5e5e5] last:border-r-0"
                >
                  <div className="flex items-center gap-2 justify-center">
                    <MapPin className="w-4 h-4 text-[#404040]" />
                    <p className="text-[14px] lg:text-[16px] font-normal text-[#404040]">
                      {vendor.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Average Rating Row */}
            <div className="flex border-b border-[#e5e5e5]">
              <div className="bg-[#fafafa] w-[112px] lg:w-[140px] p-4 border-r border-[#d4d4d4]">
                <p className="text-[14px] lg:text-[16px] font-normal text-[#404040]">
                  Average Rating
                </p>
              </div>
              {vendors.map((vendor) => (
                <div
                  key={vendor.id}
                  className="flex-1 p-4 border-r border-[#e5e5e5] last:border-r-0"
                >
                  <div className="flex items-center gap-2 justify-center">
                    {renderStars(vendor.rating)}
                    <div className="flex items-center gap-1">
                      <span className="text-[14px] lg:text-[16px] font-normal text-[#171717]">
                        {vendor.rating}
                      </span>
                      <span className="text-[12px] lg:text-[14px] font-normal text-[#737373]">
                        ({vendor.reviewCount})
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Service Category Row */}
            <div className="flex border-b border-[#e5e5e5]">
              <div className="bg-[#fafafa] w-[112px] lg:w-[140px] p-4 border-r border-[#d4d4d4]">
                <p className="text-[14px] lg:text-[16px] font-normal text-[#404040]">
                  Service Category
                </p>
              </div>
              {vendors.map((vendor) => (
                <div
                  key={vendor.id}
                  className="flex-1 p-4 border-r border-[#e5e5e5] last:border-r-0 flex items-center justify-center"
                >
                  <span className="border border-[#d4d4d4] rounded-[8px] px-2 py-1 text-[12px] font-normal text-[#404040]">
                    {vendor.categories[0] || "N/A"}
                  </span>
                </div>
              ))}
            </div>

            {/* Products Row */}
            <div className="flex border-b border-[#e5e5e5]">
              <div className="bg-[#fafafa] w-[112px] lg:w-[140px] p-4 border-r border-[#d4d4d4]">
                <p className="text-[14px] lg:text-[16px] font-normal text-[#404040]">Products</p>
              </div>
              {vendors.map((vendor) => (
                <div
                  key={vendor.id}
                  className="flex-1 p-4 border-r border-[#e5e5e5] last:border-r-0"
                >
                  <div className="flex flex-col gap-2 items-center">
                    {vendor.categories.slice(0, 3).map((category, idx) => (
                      <span
                        key={idx}
                        className="border border-[#d4d4d4] rounded-[8px] px-2 py-1 text-[12px] font-normal text-[#404040]"
                      >
                        {category}
                      </span>
                    ))}
                    {vendor.categories.length === 0 && (
                      <span className="text-[12px] font-normal text-[#404040]">
                        No products listed
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Actions Row */}
            <div className="flex">
              <div className="bg-[#fafafa] w-[112px] lg:w-[140px] p-4 border-r border-[#d4d4d4]">
                <p className="text-[14px] lg:text-[16px] font-normal text-[#404040]">Actions</p>
              </div>
              {vendors.map((vendor) => (
                <div
                  key={vendor.id}
                  className="flex-1 p-4 border-r border-[#e5e5e5] last:border-r-0"
                >
                  <div className="flex flex-col gap-2">
                    <a
                      href={`/customers-portal/vendors/${vendor.id}`}
                      className="bg-white border border-[#d4d4d4] rounded-[8px] px-3 py-2 text-[14px] font-normal text-[#0a0a0a] text-center hover:bg-gray-50 transition"
                    >
                      View Profile
                    </a>
                    <button className="bg-[#050a30] rounded-[8px] px-3 py-2 text-[14px] font-normal text-white hover:bg-[#0a1440] transition">
                      Message Vendor
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}



