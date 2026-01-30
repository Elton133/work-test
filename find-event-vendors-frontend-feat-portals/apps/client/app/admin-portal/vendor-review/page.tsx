"use client";

import { Search, ChevronDown } from "lucide-react";
import Link from "next/link";

export default function AdminVendorReviewPage() {
  const vendors = [
    {
      id: 1,
      name: "Elite Catering Co.",
      contact: "Sarah Johnson",
      email: "sarah@elitecatering.com",
      phone: "(555) 123-4567",
      location: "New York, NY",
      submitted: "12/14/2024",
      status: "Pending",
      statusColor: "bg-[#fff6e3]",
    },
    {
      id: 2,
      name: "Elite Catering Co.",
      contact: "Sarah Johnson",
      email: "sarah@elitecatering.com",
      phone: "(555) 123-4567",
      location: "New York, NY",
      submitted: "12/14/2024",
      status: "Under Review",
      statusColor: "bg-[#9dcefd]",
    },
    {
      id: 3,
      name: "Elite Catering Co.",
      contact: "Sarah Johnson",
      email: "sarah@elitecatering.com",
      phone: "(555) 123-4567",
      location: "New York, NY",
      submitted: "12/14/2024",
      status: "Pending",
      statusColor: "bg-[#fff6e3]",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-2">
          Vendor Reviews
        </h1>
        <p className="text-[14px] lg:text-[18px] font-medium text-black">
          Review and approve or reject vendor registration requests.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white border border-[#eaeaea] rounded-[20px] p-5 mb-6 flex flex-col lg:flex-row gap-4 lg:gap-[35px] items-center">
        <div className="bg-[#f7f7f7] h-[38px] rounded-[12px] flex-1 w-full lg:w-[441px] flex items-center gap-[11px] px-[17px]">
          <Search className="w-[18px] h-[18px] text-[#979797]" />
          <input
            type="text"
            placeholder="Search vendors or categories"
            className="flex-1 bg-transparent text-[14px] text-[#979797] outline-none"
          />
        </div>
        <div className="bg-[#f7f7f7] h-[38px] rounded-[12px] flex items-center justify-between px-[10px] gap-[40px] w-full lg:w-[260px] cursor-pointer">
          <span className="text-[14px] text-black">All Categories</span>
          <ChevronDown className="w-6 h-6 text-black" />
        </div>
        <div className="bg-[#f7f7f7] h-[38px] rounded-[12px] flex items-center justify-between px-[10px] gap-[40px] w-full lg:w-[260px] cursor-pointer">
          <span className="text-[14px] text-black">All Status</span>
          <ChevronDown className="w-6 h-6 text-black" />
        </div>
      </div>

      {/* Vendor Cards */}
      <div className="space-y-7">
        {vendors.map((vendor) => (
          <div
            key={vendor.id}
            className="bg-white border border-[#d9d9d9] rounded-[20px] p-[34px]"
          >
            <div className="flex flex-col lg:flex-row gap-6 lg:gap-[35px] items-start justify-between">
              <div className="flex-1">
                <div className="mb-[33px]">
                  <h3 className="text-[18px] font-semibold text-black mb-1">
                    {vendor.name}
                  </h3>
                  <p className="text-[14px] font-normal text-black">{vendor.contact}</p>
                </div>
                <div className="flex flex-col lg:flex-row gap-[13px] lg:gap-[91px] text-[14px] font-normal text-black">
                  <div className="flex flex-col gap-[13px]">
                    <p>{vendor.email}</p>
                    <p>{vendor.phone}</p>
                  </div>
                  <div className="flex flex-col gap-[13px]">
                    <p>{vendor.location}</p>
                    <p>Submitted: {vendor.submitted}</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-[13px] items-end">
                <div
                  className={`${vendor.statusColor} px-[10px] py-[10px] rounded-[12px] h-[25px] lg:h-[27px] flex items-center justify-center`}
                >
                  <span className="text-[12px] lg:text-[14px] text-black">{vendor.status}</span>
                </div>
                <div className="flex flex-col gap-[13px] w-[134px]">
                  <button className="bg-white border border-[#b3b3b3] rounded-[8px] h-[31px] flex items-center justify-center text-[12px] font-semibold text-black hover:bg-gray-50">
                    View Details
                  </button>
                  <button className="bg-[#600fd7] rounded-[8px] h-[31px] flex items-center justify-center text-[12px] font-bold text-white hover:opacity-90">
                    Approve
                  </button>
                  <button className="bg-[#050a30] rounded-[8px] h-[31px] flex items-center justify-center text-[12px] font-bold text-white hover:opacity-90">
                    Reject
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

