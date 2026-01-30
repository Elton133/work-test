"use client";

import Link from "next/link";
import { Search, ChevronDown, Flag, Trash2, CheckCircle2 } from "lucide-react";
import { Star } from "lucide-react";

export default function AdminReviewModerationPage() {
  const stats = [
    { label: "Total Reviews", value: "4", change: "+12%", color: "bg-[#c9ffda]", icon: CheckCircle2 },
    { label: "Pending Reviews", value: "1", change: "5 new", color: "bg-[#ddedfd]", icon: Flag },
    { label: "Deleted Reviews", value: "2", color: "bg-[#ffeaea]", icon: Trash2 },
    { label: "Published Reviews", value: "2", change: "+8%", color: "bg-[#fff6e3]", icon: CheckCircle2 },
    { label: "Flagged Reviews", value: "1", change: "+5", color: "bg-[#ebdcff]", icon: Flag },
  ];

  const reviews = [
    {
      id: 1,
      vendor: "Golden Events Décor",
      reviewer: "John Smith",
      date: "12/10/2024",
      rating: 5,
      comment: "Absolutely fantastic service! The food was delicious and the presentation was beautiful. Our guests couldn't stop talking about the meal. Highly recommend for any event!",
      status: "Published",
      statusColor: "bg-[#9cd7ff]",
      statusTextColor: "text-[#050a30]",
      borderColor: "border-[#d9d9d9]",
    },
    {
      id: 2,
      vendor: "Perfect Photos Studio",
      reviewer: "Kofii Siaw",
      date: "12/10/2024",
      rating: 1,
      comment: "Terrible experience. The photographer was late and unprofessional. Many photos were out of focus and poorly composed. Worst service ever!!!",
      status: "Flagged",
      statusColor: "bg-[#fff2f2]",
      statusTextColor: "text-[red]",
      borderColor: "border-[red]",
    },
    {
      id: 3,
      vendor: "Golden Events Décor",
      reviewer: "John Smith",
      date: "12/10/2024",
      rating: 5,
      comment: "Absolutely fantastic service! The food was delicious and the presentation was beautiful. Our guests couldn't stop talking about the meal. Highly recommend for any event!",
      status: "Published",
      statusColor: "bg-[#9cd7ff]",
      statusTextColor: "text-[#050a30]",
      borderColor: "border-[#d9d9d9]",
    },
    {
      id: 4,
      vendor: "Elite Catering Co.",
      reviewer: "Akua Mensah",
      date: "12/10/2024",
      rating: 5,
      comment: "Absolutely fantastic service! The food was delicious and the presentation was beautiful. Our guests couldn't stop talking about the meal. Highly recommend for any event!",
      status: "Pending",
      statusColor: "bg-[#fffdeb]",
      statusTextColor: "text-black",
      borderColor: "border-[#d9d9d9]",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-2">
              Review Moderation
            </h1>
            <p className="text-[14px] lg:text-[18px] font-medium text-black">
              Monitor and manage vendor reviews and ratings
            </p>
          </div>
          <Link
            href="/admin-portal/reviews/deleted"
            className="text-[#600fd7] text-[14px] font-medium hover:underline"
          >
            View Deleted Reviews
          </Link>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white border border-[rgba(217,217,217,0.6)] rounded-[12px] p-6 flex flex-col items-center"
            >
              <div className={`${stat.color} w-[47px] h-[47px] rounded-[12px] flex items-center justify-center mb-2`}>
                <Icon className="w-6 h-6 text-[#600fd7]" />
              </div>
              <p className="text-[24px] font-bold text-black mb-1">{stat.value}</p>
              <p className="text-[16px] font-normal text-black text-center">{stat.label}</p>
              {stat.change && (
                <p className="text-[12px] text-[#600fd7] mt-1">{stat.change}</p>
              )}
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="bg-white border border-[#eaeaea] rounded-[20px] p-5 mb-6 flex flex-col lg:flex-row gap-4 lg:gap-[22px] items-center">
        <div className="bg-[#f7f7f7] h-[38px] rounded-[12px] flex-1 w-full lg:w-[441px] flex items-center gap-[11px] px-[17px]">
          <Search className="w-[18px] h-[18px] text-[#979797]" />
          <input
            type="text"
            placeholder="Search reviews..."
            className="flex-1 bg-transparent text-[14px] text-[#979797] outline-none"
          />
        </div>
        <div className="bg-[#f7f7f7] h-[38px] rounded-[12px] flex items-center justify-between px-[10px] gap-[42px] w-full lg:w-[153px] cursor-pointer">
          <span className="text-[14px] text-black">All Status</span>
          <ChevronDown className="w-6 h-6 text-black" />
        </div>
        <div className="bg-[#f7f7f7] h-[38px] rounded-[12px] flex items-center justify-between px-[10px] gap-[42px] w-full lg:w-[153px] cursor-pointer">
          <span className="text-[14px] text-black">All Ratings</span>
          <ChevronDown className="w-6 h-6 text-black" />
        </div>
        <div className="bg-[#f7f7f7] h-[38px] rounded-[12px] flex items-center justify-between pl-[13px] pr-[10px] gap-[36px] w-full lg:w-[189px] cursor-pointer">
          <span className="text-[14px] text-black">Sort Reviews</span>
          <ChevronDown className="w-6 h-6 text-black" />
        </div>
      </div>

      {/* Reviews List */}
      <div className="space-y-[31px]">
        {reviews.map((review) => (
          <div
            key={review.id}
            className={`bg-white border ${review.borderColor} rounded-[20px] p-[25px] pl-[30px]`}
          >
            <div className="flex flex-col lg:flex-row gap-[50px] items-start justify-between">
              <div className="flex-1">
                <div className="mb-[18px]">
                  <h3 className="text-[20px] font-medium text-black mb-1">
                    {review.vendor}
                  </h3>
                  <p className="text-[14px] font-normal text-black">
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
                <p className="text-[14px] font-normal text-black leading-[20px]">
                  {review.comment}
                </p>
              </div>
              <div className="flex flex-col gap-[50px] items-end">
                <div
                  className={`${review.statusColor} px-[10px] py-[10px] rounded-[12px] h-[27px] flex items-center justify-center`}
                >
                  <span className={`text-[12px] ${review.statusTextColor}`}>{review.status}</span>
                </div>
                <div className="flex flex-col gap-[13px] w-[134px]">
                  {review.status === "Flagged" ? (
                    <>
                      <button className="bg-[#600fd7] rounded-[8px] h-[31px] flex items-center justify-center text-[12px] font-normal text-white hover:opacity-90">
                        Approve
                      </button>
                      <button className="bg-[#050a30] rounded-[8px] h-[31px] flex items-center justify-center text-[12px] font-normal text-white hover:opacity-90">
                        Delete
                      </button>
                    </>
                  ) : (
                    <>
                      <button className="bg-white border border-[#d9d9d9] rounded-[8px] h-[31px] flex items-center justify-center text-[12px] font-normal text-black hover:bg-gray-50">
                        Flag
                      </button>
                      <button className="bg-[#050a30] rounded-[8px] h-[31px] flex items-center justify-center text-[12px] font-normal text-white hover:opacity-90">
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

