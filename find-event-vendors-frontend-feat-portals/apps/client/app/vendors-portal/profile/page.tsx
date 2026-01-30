"use client";

import { useState } from "react";
import { Card, CardContent } from "../../../lib/components/ui/card";
import { Star, MapPin, Award, Camera, Edit, Upload, ChevronDown, Calendar, Clock } from "lucide-react";
import Image from "next/image";
import AddProductModal from "../../../components/modals/AddProductModal";
import EditProductModal from "../../../components/modals/EditProductModal";

const products = [
  {
    id: 1,
    name: "Product A",
    description: "A brief description of this product showcasing skills and expertise.",
    price: "$300",
    image: "/bc.png",
  },
  {
    id: 2,
    name: "Product B",
    description: "A brief description of this product showcasing skills and expertise.",
    price: "$245",
    image: "/be.png",
  },
  {
    id: 3,
    name: "Product C",
    description: "A brief description of this product showcasing skills and expertise.",
    price: "$600",
    image: "/rd.png",
  },
];

const reviews = [
  {
    id: 1,
    name: "Ama Darko",
    initials: "AD",
    color: "#600fd7",
    comment: "Absolutely amazing! The cakes were beautiful and delicious.",
    time: "3 days ago",
  },
  {
    id: 2,
    name: "Kwame Asante",
    initials: "KA",
    color: "#da8814",
    comment: "Professional service and great quality. Highly recommend!",
    time: "2 weeks ago",
  },
  {
    id: 3,
    name: "Efua Mensah",
    initials: "EM",
    color: "#3888f7",
    comment: "Good service, would book again for future events.",
    time: "1 month ago",
  },
];

const galleryImages = [
  "/cake1.png",
  "/cake2.png",
  "/cake3.png",
  "/cake4.png",
  "/cake5.png",
];

const moreVendors = [
  {
    id: 1,
    name: "Bella Cakes",
    initials: "BC",
    bgColor: "#ffdcdd",
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    tags: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
    verified: true,
  },
  {
    id: 2,
    name: "Bella Cakes",
    initials: "BC",
    bgColor: "#ecffdc",
    rating: 4.8,
    reviewCount: 24,
    location: "Accra",
    description: "Custom cakes and desserts that taste as good as they look",
    tags: ["Wedding Cakes", "Custom Desserts", "Event Catering"],
    verified: true,
  },
];

export default function ProfilePage() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<typeof products[0] | null>(null);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState("");

  const handleEditProduct = (product: typeof products[0]) => {
    setEditingProduct(product);
    setIsEditModalOpen(true);
  };

  return (
    <div className="flex-1 bg-white min-h-screen">
      {/* Cover Photo Section */}
      <div className="relative mb-4 lg:mb-7 rounded-[12px] overflow-hidden h-[214px] lg:h-[282px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/cake-banner.png"
          alt="Cover"
          className="w-full h-full object-cover blur-[0.75px]"
        />
        {/* Profile Picture Overlay */}
        <div className="absolute bottom-0 left-[12px] lg:left-[5px] flex items-center justify-center">
          <div className="bg-[#ebdcff] w-[100px] h-[100px] lg:w-[161px] lg:h-[161px] rounded-full flex items-center justify-center relative">
            <span className="text-[40px] lg:text-[60px] font-normal text-black">BC</span>
            {/* Profile Picture Camera Button - positioned at bottom of circle */}
            <button className="absolute bottom-[11px] lg:bottom-[18px] left-1/2 -translate-x-1/2 bg-[#1e1e1e] p-[6px] lg:p-[10px] rounded-full hover:bg-[#2a2a2a] transition-colors">
              <Camera className="w-[11px] h-[11px] lg:w-[17px] lg:h-[17px] text-white" />
            </button>
          </div>
        </div>
        {/* Cover Photo Camera Button */}
        <button className="absolute top-[182px] right-[12px] lg:top-[233px] lg:right-[47px] bg-[#0a0a0a] p-[6px] lg:p-[10px] rounded-full hover:bg-[#1a1a1a] transition-colors">
          <Camera className="w-[11px] h-[11px] lg:w-[17px] lg:h-[17px] text-white" />
        </button>
      </div>

      {/* Profile Info */}
      <div className="mb-4 lg:mb-7 px-4 lg:px-8">
        <div className="flex items-start gap-2 lg:gap-4 mb-3 lg:mb-4">
          <div className="flex-1">
            <h1 className="text-[24px] lg:text-[40px] font-bold text-black mb-1 lg:mb-2">
              Bella Cakes & Catering
            </h1>
            <p className="text-[16px] lg:text-[24px] font-normal text-black">
              Catering & Food Services
            </p>
          </div>
          <div className="w-[20px] h-[20px] lg:w-[35px] lg:h-[35px] bg-[#050a30] rounded-full flex items-center justify-center mt-[6px] lg:mt-[13px]">
            <span className="text-white text-[8px] lg:text-[10px]">✓</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:gap-[43px] mb-3 lg:mb-4">
          <div className="flex items-center gap-2 lg:gap-[19px]">
            <div className="flex items-center gap-0.5 lg:gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-[12px] h-[12px] lg:w-[20px] lg:h-[20px] text-[#7a7a7a] fill-[#7a7a7a]"
                />
              ))}
            </div>
            <span className="text-[16px] lg:text-[18px] font-semibold">4.8</span>
            <span className="text-[16px] lg:text-[18px] font-normal">(24)</span>
          </div>
          <div className="flex items-center gap-1 lg:gap-[2px]">
            <MapPin className="w-[13px] h-[14px] lg:w-[20px] lg:h-[21px] text-black" />
            <span className="text-[16px] lg:text-[18px] font-normal text-black">Accra</span>
          </div>
          <div className="flex items-center gap-1 lg:gap-[2px]">
            <Award className="w-[14px] h-[14px] lg:w-[21px] lg:h-[21px] text-black" />
            <span className="text-[16px] lg:text-[18px] font-normal text-black">
              2 years experience
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 lg:gap-[64px] mb-3 lg:mb-4">
          <div className="flex items-center gap-1 lg:gap-[8px]">
            <Calendar className="w-[16px] h-[16px] lg:w-[22px] lg:h-[22px] text-black" />
            <span className="text-[14px] lg:text-[18px] font-normal text-black">
              Available Days: <span className="font-medium">Monday - Saturday</span>
            </span>
          </div>
          <div className="flex items-center gap-1 lg:gap-[10px]">
            <Clock className="w-[16px] h-[16px] lg:w-[22px] lg:h-[22px] text-black" />
            <span className="text-[14px] lg:text-[18px] font-normal text-black">
              Working Hours: <span className="font-medium">9:00 AM - 6:00 PM</span>
            </span>
          </div>
        </div>

        <p className="text-[14px] lg:text-[18px] font-normal text-black leading-[20px] lg:leading-[26px] max-w-full lg:max-w-[577px]">
          Premium catering services for weddings, birthdays, and corporate
          events. Specializing in custom cakes and traditional Ghanaian cuisine.
          We pride ourselves on quality ingredients, beautiful presentation,
          and exceptional service.
        </p>
      </div>

      {/* Product Showcase */}
      <div className="mb-4 lg:mb-7 px-4 lg:px-8">
        <div className="flex items-center justify-between mb-4 lg:mb-5">
          <h2 className="text-[18px] lg:text-[20px] font-bold text-black">Product Showcase</h2>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="lg:hidden bg-[#600fd7] text-white p-2 rounded-full hover:bg-[#4B0BAE] transition-colors"
          >
            <Edit className="w-5 h-5" />
          </button>
        </div>
        <Card className="border border-[#d4d4d4] rounded-[20px]">
          <CardContent className="p-4 lg:p-[30px]">
            <div className="flex flex-col gap-4 lg:gap-[26px]">
              <div className="hidden lg:flex justify-end">
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="bg-[#600fd7] text-white px-[27px] py-[5px] rounded-[12px] h-[45px] text-[16px] font-medium hover:bg-[#4B0BAE] transition-colors"
                >
                  + Add Product
                </button>
              </div>
              <div className="flex lg:flex gap-4 lg:gap-[54px] overflow-x-auto lg:overflow-visible pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
                {products.map((product) => (
                  <div key={product.id} className="w-[274px] lg:w-[274px] relative">
                    <div className="h-[150px] lg:h-[165px] bg-gray-200 rounded-t-[8px] relative overflow-hidden">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                      <button
                        onClick={() => handleEditProduct(product)}
                        className="absolute top-[11px] right-[11px] lg:top-[14.5px] lg:right-[14.5px] bg-black/10 p-[8px] lg:p-[10px] rounded-full hover:bg-black/20 transition-colors z-10"
                      >
                        <Edit className="w-2.5 h-2.5 lg:w-3 lg:h-3" />
                      </button>
                    </div>
                    <div className="border border-[#d7d7d7] rounded-b-[8px] p-3 lg:p-5">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="text-[12px] lg:text-[14px] font-semibold text-black">
                          {product.name}
                        </h3>
                        <span className="text-[12px] lg:text-[14px] font-normal text-black">
                          {product.price}
                        </span>
                      </div>
                      <p className="text-[9px] lg:text-[10px] font-normal text-black leading-[1.4] line-clamp-2 mb-3 lg:mb-0">
                        {product.description}
                      </p>
                      <button className="lg:hidden w-full bg-[#600fd7] text-white py-2 rounded-[8px] text-[12px] font-medium hover:bg-[#4B0BAE] transition-colors">
                        Inquire
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gallery */}
      <div className="mb-4 lg:mb-7 px-4 lg:px-8">
        <h2 className="text-[18px] lg:text-[20px] font-bold text-black mb-4 lg:mb-5">Gallery</h2>
        <Card className="border border-[#d4d4d4] rounded-[20px]">
          <CardContent className="p-4 lg:p-[51px]">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-[36px]">
              {galleryImages.map((img, i) => (
                <div
                  key={i}
                  className="h-[150px] lg:h-[242px] bg-gray-200 rounded-[12px] relative overflow-hidden"
                >
                  <Image
                    src={img}
                    alt={`Gallery image ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
              <div className="h-[150px] lg:h-[242px] border border-[#d9d9d9] rounded-[12px] flex flex-col items-center justify-center gap-1 lg:gap-[3px] p-2 lg:p-[9px] cursor-pointer hover:border-[#600fd7] transition-colors">
                <Upload className="w-[48px] h-[48px] lg:w-[82px] lg:h-[82px] text-black" />
                <button className="px-3 lg:px-[27px] py-1 lg:py-[5px] rounded-[12px] text-[12px] lg:text-[16px] font-medium text-black hover:bg-gray-50 transition-colors">
                  Upload more photos
                </button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Reviews & Ratings */}
      <div className="px-4 lg:px-8 pb-4 lg:pb-8">
        <div className="flex items-center justify-between mb-4 lg:mb-5">
          <h2 className="text-[18px] lg:text-[20px] font-semibold text-black">
            Reviews & Ratings (24)
          </h2>
          <div className="relative">
            <select className="appearance-none border border-[rgba(217,217,217,0.7)] rounded-[12px] px-2 lg:px-[13px] py-1.5 lg:py-[10px] pr-8 lg:pr-[40px] text-[12px] lg:text-[14px] font-normal text-black bg-white cursor-pointer hover:border-[#600fd7] transition-colors">
              <option>Sort by</option>
            </select>
            <ChevronDown className="absolute right-2 lg:right-[10px] top-1/2 -translate-y-1/2 w-4 h-4 lg:w-5 lg:h-5 text-black pointer-events-none" />
          </div>
        </div>
        <Card className="border border-[#d4d4d4] rounded-[20px]">
          <CardContent className="p-4 lg:p-[48px]">
            <div className="flex items-center gap-3 lg:gap-[19px] mb-3 lg:mb-[17px]">
              <div className="flex items-center gap-0.5 lg:gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-[12px] h-[12px] lg:w-[20px] lg:h-[20px] text-[#7a7a7a] fill-[#7a7a7a]"
                  />
                ))}
              </div>
              <span className="text-[16px] lg:text-[18px] font-semibold">4.8</span>
              <span className="text-[14px] lg:text-[18px] font-normal">Based on 234 reviews</span>
            </div>
            <div className="space-y-0 mb-4 lg:mb-6">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="flex items-start gap-3 lg:gap-4 pb-3 lg:pb-4 pt-3 lg:pt-4 border-t border-[#d9d9d9] first:border-t-0"
                >
                  <div
                            className="w-[35px] h-[35px] lg:w-[36px] lg:h-[36px] rounded-full flex items-center justify-center text-white text-[18px] lg:text-[20px] font-semibold"
                    style={{ backgroundColor: review.color }}
                  >
                    {review.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="text-[16px] lg:text-[18px] font-medium text-black">
                        {review.name}
                      </h3>
                      <span className="text-[10px] lg:text-[10px] font-normal text-[#0c0c0c] shrink-0 ml-2">
                        {review.time}
                      </span>
                    </div>
                    <p className="text-[12px] lg:text-[14px] font-normal text-[#5a5a5a]">
                      {review.comment}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full lg:w-auto bg-[#050a30] text-white px-6 lg:px-[43px] py-2 lg:py-[11px] rounded-[12px] text-[14px] font-semibold hover:bg-[#0a1440] transition-colors">
              Show More
            </button>
          </CardContent>
        </Card>
      </div>

      {/* More Vendors in this category */}
      <div className="px-4 lg:px-8 pb-4 lg:pb-8">
        <Card className="border border-[#d4d4d4] rounded-[12px]">
          <CardContent className="p-4 lg:p-[47px]">
            <h2 className="text-[18px] lg:text-[20px] font-medium text-black mb-4 lg:mb-[25px]">
              More Vendors in this category
            </h2>
            <div className="flex gap-4 lg:gap-[41px] overflow-x-auto pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
              {moreVendors.map((vendor) => (
                <div
                  key={vendor.id}
                  className="bg-white border border-[#e7e7e7] rounded-[12px] p-3 lg:p-[12px] w-[285px] lg:w-[285px] shrink-0"
                >
                  <div
                    className="h-[120px] lg:h-[188px] rounded-t-[12px] relative mb-3 lg:mb-[11px]"
                    style={{ backgroundColor: vendor.bgColor }}
                  >
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-[40px] lg:text-[64px] font-normal text-black">
                        {vendor.initials}
                      </span>
                    </div>
                    {vendor.verified && (
                      <div className="absolute top-2 lg:top-[8px] right-2 lg:right-[8px] w-[20px] h-[20px] lg:w-[25px] lg:h-[25px] bg-[#050a30] rounded-full flex items-center justify-center">
                        <span className="text-white text-[8px] lg:text-[10px]">✓</span>
                      </div>
                    )}
                  </div>
                  <h3 className="text-[16px] lg:text-[18px] font-normal text-black mb-2 lg:mb-[11px]">
                    {vendor.name}
                  </h3>
                  <div className="flex items-center gap-2 lg:gap-[12px] mb-2 lg:mb-[11px]">
                    <div className="flex items-center gap-1 lg:gap-[5px]">
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-[12px] h-[12px] lg:w-[15px] lg:h-[15px] ${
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
                      <MapPin className="w-[14px] h-[14px] lg:w-[16px] lg:h-[17px] text-[#7a7a7a]" />
                      <span className="text-[11px] lg:text-[12px] font-normal text-[#7a7a7a]">
                        {vendor.location}
                      </span>
                    </div>
                  </div>
                  <p className="text-[10px] lg:text-[10px] font-normal text-[#4a4a4a] leading-[15px] mb-2 lg:mb-[11px]">
                    {vendor.description}
                  </p>
                  <div className="flex flex-wrap gap-1 lg:gap-[7px]">
                    {vendor.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="border-[0.5px] border-[#050a30] rounded-[7px] px-1.5 lg:px-[5px] py-0.5 lg:py-[4px] text-[8px] font-normal text-[#050a30]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Leave a Review */}
      <div className="px-4 lg:px-8 pb-4 lg:pb-8">
        <Card className="border border-[#d4d4d4] rounded-[20px]">
          <CardContent className="p-4 lg:p-[48px]">
            <h2 className="text-[18px] lg:text-[20px] font-semibold text-black mb-4 lg:mb-[16px]">
              Leave a Review
            </h2>
            <div className="flex flex-col gap-4 lg:gap-[17px]">
              <div className="flex items-center gap-2 lg:gap-[26px]">
                {[...Array(5)].map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setReviewRating(i + 1)}
                    className="focus:outline-none"
                  >
                    <Star
                      className={`w-[18px] h-[18px] lg:w-[21px] lg:h-[21px] transition-colors ${
                        i < reviewRating
                          ? "text-[#050a30] fill-[#050a30]"
                          : "text-gray-300"
                      }`}
                      fill={i < reviewRating ? "currentColor" : "none"}
                    />
                  </button>
                ))}
              </div>
              <textarea
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
                placeholder="Your review..."
                className="w-full h-[120px] lg:h-[156px] border border-[#d9d9d9] rounded-[12px] px-3 lg:px-[13px] py-2 lg:py-[13px] text-[12px] lg:text-[12px] font-normal text-[#7a7a7a] placeholder:text-[#7a7a7a] resize-none focus:outline-none focus:border-[#600fd7] transition-colors"
              />
              <button
                onClick={() => {
                  if (reviewRating > 0 && reviewText.trim()) {
                    console.log("Review submitted:", { rating: reviewRating, text: reviewText });
                    setReviewRating(0);
                    setReviewText("");
                    // TODO: Handle review submission
                  }
                }}
                className="w-full lg:w-auto bg-[#050a30] text-white px-6 lg:px-[43px] py-2 lg:py-[11px] rounded-[12px] text-[14px] font-semibold hover:bg-[#0a1440] transition-colors"
              >
                Submit Review
              </button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={(product) => {
          console.log("Product added:", product);
          // TODO: Handle product addition
        }}
      />
      <EditProductModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setEditingProduct(null);
        }}
        onSave={(product) => {
          console.log("Product updated:", product);
          // TODO: Handle product update
        }}
        product={editingProduct}
      />
    </div>
  );
}
