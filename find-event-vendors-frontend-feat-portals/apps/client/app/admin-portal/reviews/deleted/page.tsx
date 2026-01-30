"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Search, ChevronDown, RotateCcw, Trash2 } from "lucide-react";
import { Star } from "lucide-react";

export default function DeletedReviewsPage() {
  const router = useRouter();

  const reviews = [
    {
      id: 1,
      vendor: "Perfect Photos Studio",
      reviewer: "Kofii Siaw",
      date: "12/10/2024",
      rating: 1,
      comment: "Terrible experience. The photographer was late and unprofessional. Many photos were out of focus and poorly composed. Worst service ever!!!",
    },
    {
      id: 2,
      vendor: "Bad Actor Co.",
      reviewer: "Nana Yaa",
      date: "11/28/2024",
      rating: 1,
      comment: "This is obvious spam content with inappropriate links and content.",
    },
  ];

  return (
    <div>
      {/* Back Button */}
      <button
        onClick={() => router.back()}
        className="flex items-center gap-2 text-[#600fd7] mb-6 text-[16px]"
      >
        <ArrowLeft className="w-6 h-6" />
        Back to Reviews
      </button>

      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-2">
          Deleted Reviews
        </h1>
        <p className="text-[14px] lg:text-[18px] font-normal text-[#666]">
          Review and manage deleted reviews
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white border border-[#eaeaea] rounded-[20px] p-5 mb-6 flex flex-col lg:flex-row gap-4 lg:gap-[31px] items-center">
        <div className="bg-[#f7f7f7] h-[38px] rounded-[12px] flex-1 w-full lg:w-[567px] flex items-center gap-[11px] px-[17px]">
          <Search className="w-[18px] h-[18px] text-[#979797]" />
          <input
            type="text"
            placeholder="Search reviews..."
            className="flex-1 bg-transparent text-[14px] text-[#979797] outline-none"
          />
        </div>
        <div className="bg-[#f7f7f7] h-[38px] rounded-[12px] flex items-center justify-between px-[10px] gap-[83px] w-full lg:w-[194px] cursor-pointer">
          <span className="text-[14px] text-black">All Ratings</span>
          <ChevronDown className="w-6 h-6 text-black" />
        </div>
        <div className="bg-[#f7f7f7] h-[38px] rounded-[12px] flex items-center justify-between px-[10px] gap-[66px] w-full lg:w-[194px] cursor-pointer">
          <span className="text-[14px] text-black">Sort Reviews</span>
          <ChevronDown className="w-6 h-6 text-black" />
        </div>
      </div>

      {/* Deleted Reviews List */}
      <div className="space-y-8">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-white border border-[#ff848a] rounded-[20px] p-[25px] pl-[30px]"
          >
            <div className="flex flex-col lg:flex-row gap-[158px] items-start justify-between">
              <div className="flex-1">
                <div className="mb-[18px]">
                  <h3 className="text-[20px] font-medium text-[#5a5a5a] mb-1">
                    {review.vendor}
                  </h3>
                  <p className="text-[14px] font-normal text-[#6a7282]">
                    {review.reviewer} • {review.date}
                  </p>
                </div>
                <div className="flex gap-1 mb-[18px]">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-[23.667px] h-[21px] ${
                        i < review.rating ? "fill-[#FEC713] text-[#FEC713]" : "text-[#b3b3b3]"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-[14px] font-normal text-[#5a5a5a] leading-[20px]">
                  {review.comment}
                </p>
              </div>
              <div className="flex flex-col gap-[13px] w-[134px]">
                <button className="bg-[#050a30] rounded-[8px] h-[31px] flex items-center justify-center gap-2 text-[12px] font-normal text-white hover:opacity-90">
                  <RotateCcw className="w-4 h-4" />
                  Restore
                </button>
                <button className="border border-[#e7000b] rounded-[8px] h-[31px] flex items-center justify-center gap-2 text-[12px] font-normal text-[#e7000b] hover:bg-red-50">
                  <Trash2 className="w-4 h-4" />
                  Delete Forever
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

