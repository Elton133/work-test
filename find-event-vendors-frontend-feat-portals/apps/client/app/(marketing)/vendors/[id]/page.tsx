"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import { Star, MapPin,  Heart, Ribbon, LucideVerified } from "lucide-react";
import Link from "next/link";

// Mock vendor data - replace with actual API call
const mockVendor = {
  id: 1,
  name: "Bella Cakes & Catering",
  initials: "BC",
  category: "Catering & Food Services",
  verified: true,
  rating: 4.8,
  reviewCount: 234,
  location: "Accra",
  experience: "2 years experience",
  description: "Premium catering services for weddings, birthdays, and corporate events. Specializing in custom cakes and traditional Ghanaian cuisine. We pride ourselves on quality ingredients, beautiful presentation, and exceptional service.",
  coverImage: "/cake-banner.png", 
  profileImage: "/cake-banner.png",
  products: [
    {
      id: 1,
      name: "Product A",
      description: "A brief description of this product showcasing skills and expertise.",
      image: "/bc.png"
    },
    {
      id: 2,
      name: "Product B",
      description: "A brief description of this product showcasing skills and expertise.",
      image: "/rd.png"
    },
    {
      id: 3,
      name: "Product C",
      description: "A brief description of this product showcasing skills and expertise.",
      image: "/be.png"
    }
  ],
  gallery: [
    "/cake1.png",
    "/cake2.png",
    "/cake3.png",
    "/cake4.png",
    "/cake5.png",
  ],
  reviews: [
    {
      id: 1,
      reviewerName: "Ama Darko",
      initials: "AD",
      rating: 5,
      comment: "Absolutely amazing! The cakes were beautiful and delicious.",
      timeAgo: "3 days ago",
      color: "#600fd7"
    },
    {
      id: 2,
      reviewerName: "Kwame Asante",
      initials: "KA",
      rating: 5,
      comment: "Professional service and great quality. Highly recommend!",
      timeAgo: "2 weeks ago",
      color: "#da8814"
    },
    {
      id: 3,
      reviewerName: "Efua Mensah",
      initials: "EM",
      rating: 4,
      comment: "Good service, would book again for future events.",
      timeAgo: "1 month ago",
      color: "#3888f7"
    }
  ],
  relatedVendors: [
    {
      id: 2,
      name: "Bella Cakes",
      initials: "BC",
      verified: true,
      description: "Custom cakes and desserts that taste as good as they look",
      services: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
      bgColor: "#ffdcdd"
    },
    {
      id: 3,
      name: "Bella Cakes",
      initials: "BC",
      verified: true,
      description: "Custom cakes and desserts that taste as good as they look",
      services: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
      bgColor: "#ecffdc"
    }
  ]
};

export default function VendorProfilePage() {
  const params = useParams();
  const vendorId = params.id;

  // In production, fetch vendor data based on vendorId
  const vendor = mockVendor;

  const getImagePath = (initials: string) => {
    const mapping: { [key: string]: string } = {
      "RD": "/rd.png",
      "BC": "/bc.png",
      "BE": "/be.png",
    };
    return mapping[initials] || "/bc.png";
  };

  return (
    <div className="min-h-screen bg-white pt-[70px]">
      {/* Hero Banner Section */}
      <div className="relative w-full h-[282px] overflow-hidden">
        <div className="absolute inset-0 blur-[0.75px]">
          <Image
            src={getImagePath(vendor.initials)}
            alt={vendor.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="absolute left-[93px] top-[239px]">
          <div className="bg-[#ebdcff] w-[161px] h-[161px] rounded-full flex items-center justify-center relative">
            <p className="text-[60px] font-normal text-black" style={{ fontFamily: "'Island Moments', sans-serif" }}>
              {vendor.initials}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Vendor Info Section */}
        <div className="mt-[80px] mb-8 space-y-7">
          {/* Name and Category */}
          <div className="flex items-start gap-3">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h1 className="text-[40px] font-bold text-black">{vendor.name}</h1>
                {vendor.verified && (
                  <LucideVerified className="w-[35px] h-[35px] text-[#050A30]" fill="#ffffff" />
                )}
              </div>
              <p className="text-[24px] font-normal text-black">{vendor.category}</p>
            </div>
          </div>

          {/* Rating, Location, Experience */}
          <div className="flex items-center gap-11 flex-wrap">
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 text-[#7a7a7a] fill-[#7a7a7a]"
                  />
                ))}
              </div>
              <span className="text-[18px] font-semibold text-black">
                {vendor.rating} <span className="font-normal">({vendor.reviewCount})</span>
              </span>
            </div>
            <div className="flex items-center gap-1">
              <MapPin className="w-5 h-[19px] text-black" />
              <span className="text-[18px] font-normal text-black">{vendor.location}</span>
            </div>
            <div className="flex items-center gap-1">
              <Ribbon className="w-[21px] h-[21px] text-black" />
              <span className="text-[18px] font-normal text-black">{vendor.experience}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-[18px] font-normal text-black leading-[26px] max-w-[833px]">
            {vendor.description}
          </p>

          {/* Action Buttons */}
          <div className="flex items-center gap-[29px]">
            <button className="bg-[#050a30] text-white px-5 py-2 rounded-lg text-[20px] font-medium hover:opacity-90 transition">
              Book Vendor
            </button>
            <button className="border border-[#050a30] text-[#050a30] px-5 py-2 rounded-lg text-[20px] font-medium hover:bg-[#050a30] hover:text-white transition">
              Send Message
            </button>
          </div>
        </div>

        {/* Product Showcase Section */}
        <div className="mb-[28px]">
          <h2 className="text-[20px] font-medium text-black mb-[18px]">Product Showcase</h2>
          <div className="flex gap-[35px] flex-wrap">
            {vendor.products.map((product) => (
              <div key={product.id} className="flex flex-col w-[274px]">
                <div className="h-[165px] rounded-t-lg overflow-hidden bg-[#f5f5f5] p-4">
                  <div className="relative w-full h-full rounded-lg">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover rounded-lg"
                    />
                  </div>
                </div>
                <div className="bg-white border border-[#d7d7d7] rounded-b-lg px-5 pt-4 pb-3">
                  <h3 className="text-[14px] font-semibold text-black mb-1">{product.name}</h3>
                  <p className="text-[10px] text-black leading-[15px]">{product.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery Section */}
        <div className="mb-[28px]">
          <h2 className="text-[20px] font-medium text-black mb-[18px]">Gallery</h2>
          <div className="bg-white border border-[rgba(179,179,179,0.5)] rounded-[20px] p-[27px]">
            <div className="grid grid-cols-3 gap-[23px]">
              {vendor.gallery.slice(0, 6).map((image, index) => (
                <div key={index} className="relative h-[252px] rounded-xl overflow-hidden">
                  <Image
                    src={image}
                    alt={`Gallery ${index + 1}`}
                    fill
                    className="object-cover rounded-xl"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews & Ratings Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-[18px]">
            <h2 className="text-[20px] font-semibold text-black">Reviews & Ratings</h2>
            <div className="border border-[rgba(217,217,217,0.7)] rounded-xl px-3 py-2">
              <select className="bg-white text-[14px] text-black outline-none">
                <option>Sort by</option>
              </select>
            </div>
          </div>

          <div className="border border-[#d9d9d9] rounded-xl px-12 py-5">
            {/* Overall Rating */}
            <div className="flex items-center justify-between mb-4 pb-4 border-b border-[#d9d9d9]">
              <div className="flex items-center gap-5">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-[27px] h-[27px] text-[#7a7a7a] fill-[#7a7a7a]"
                    />
                  ))}
                </div>
                <span className="text-[22px] font-semibold text-black">{vendor.rating}</span>
              </div>
              <p className="text-[12px] font-normal text-[#600fd7]">Based on {vendor.reviewCount} reviews</p>
            </div>

            {/* Individual Reviews */}
            <div className="space-y-0">
              {vendor.reviews.map((review) => (
                <div key={review.id} className="py-5 border-t border-[#d9d9d9]">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-[35px] h-[35px] rounded-full flex items-center justify-center text-[20px] font-semibold text-white"
                      style={{ backgroundColor: review.color }}
                    >
                      {review.initials}
                    </div>
                    <div className="flex-1">
                      <p className="text-[14px] font-normal text-[#5a5a5a] mb-1">{review.comment}</p>
                      <p className="text-[18px] font-medium text-black">{review.reviewerName}</p>
                    </div>
                    <p className="text-[10px] font-normal text-black">{review.timeAgo}</p>
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-4 bg-[#050a30] text-white px-[43px] py-3 rounded-xl text-[14px] font-semibold hover:opacity-90 transition">
              Show More
            </button>
          </div>
        </div>

        {/* More Vendors Section */}
        <div className="mb-16">
          <h2 className="text-[20px] font-medium text-black text-center mb-[18px] capitalize">
            More Vendors in this category
          </h2>
          <div className="border border-[#d9d9d9] rounded-xl p-[12px]">
            <div className="flex gap-[41px] justify-center flex-wrap">
              {vendor.relatedVendors.map((relatedVendor) => (
                <Link key={relatedVendor.id} href={`/vendors/${relatedVendor.id}`}>
                  <div className="bg-white border border-[#e7e7e7] rounded-xl overflow-hidden w-[285px] hover:shadow-lg transition-shadow">
                    <div
                      className="relative h-[188px] flex items-center justify-center"
                      style={{ backgroundColor: relatedVendor.bgColor }}
                    >
                      <p
                        className="text-[64px] font-normal text-black"
                        style={{ fontFamily: "'Island Moments', sans-serif" }}
                      >
                        {relatedVendor.initials}
                      </p>
                      {relatedVendor.verified && (
                        <div className="absolute top-2 right-2">
                          <LucideVerified className="w-[25px] h-[25px] text-[#050A30]" fill="#ffffff" />
                        </div>
                      )}
                    </div>
                    <div className="p-3 space-y-2.5">
                      <div className="flex items-center gap-2 h-[22px]">
                        <Heart className="w-[18px] h-[18px] text-red-500 fill-red-500 flex-shrink-0" />
                        <h3 className="text-lg font-normal text-black leading-none">{relatedVendor.name}</h3>
                      </div>
                      <p className="text-[10px] leading-[15px] text-[#4a4a4a] line-clamp-2">
                        {relatedVendor.description}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {relatedVendor.services.slice(0, 3).map((service, index) => (
                          <span
                            key={index}
                            className="border border-[#050A30] border-solid rounded-[7px] px-2 py-1 text-[8px] leading-[15px] text-[#050A30] text-center whitespace-nowrap"
                            style={{ borderWidth: '0.5px' }}
                          >
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
