"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, MessageSquare, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function CustomerBookingCompletedPage() {
  const router = useRouter();

  const booking = {
    id: "BK-2025-001",
    eventName: "Emily & David Wedding",
    vendorName: "Bella Cakes",
    date: "February 2, 2026.",
    time: "10:30AM - 6:00PM",
    location: "Royal Sendchi Hotel, Keta",
    status: "completed",
    eventRequirements: [
      "Full buffet setup for 150 guests",
      "Vegetarian and vegan options",
      "Traditional Ghanaian dishes",
      "Staff for serving (5 people)",
      "Delivery and setup by 12PM",
    ],
    customer: {
      name: "Sarah Johnson",
      phone: "+233 24 123 4567",
      email: "sarah.johnson@email.com",
    },
    additionalNotes:
      "Customer requested traditional Ghanaian menu with vegetarian options. Setup required by 12:00 PM. Contact day before for final guest count confirmation.",
  };

  return (
    <div className="flex-1 bg-white min-h-screen">
      {/* Back Button */}
      <Link
        href="/customers-portal/bookings"
        className="flex items-center gap-2 text-[#600fd7] text-[14px] mb-6 hover:underline"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Bookings
      </Link>

      {/* Header */}
      <div className="mb-6 lg:mb-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        <div>
          <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-1 lg:mb-2">
            Booking Details
          </h1>
          <p className="text-[14px] lg:text-[18px] font-medium text-black">
            Manage your event bookings and schedule
          </p>
        </div>
        <button className="flex items-center gap-2 bg-[#600fd7] text-white px-4 lg:px-6 py-2 rounded-[12px] text-[14px] font-medium hover:bg-[#4B0BAE] transition w-fit">
          <MessageSquare className="w-4 h-4" />
          Message Vendor
        </button>
      </div>

      {/* Booking Card */}
      <div className="border border-[#d9d9d9] rounded-[20px] p-4 lg:p-6 mb-6 lg:mb-8">
        <div className="space-y-6 lg:space-y-9">
          {/* Event Information */}
          <div>
            <div className="flex items-start justify-between mb-4 lg:mb-7">
              <div>
                <h2 className="text-[18px] lg:text-[20px] font-bold text-black mb-2">
                  Event Information
                </h2>
                <p className="text-[12px] lg:text-[14px] font-medium text-[#171717]">
                  Booking ID: {booking.id}
                </p>
              </div>
              <div className="bg-[#c9ffda] px-[10px] py-[10px] rounded-[10px]">
                <span className="text-[10px] lg:text-[12px] font-medium text-[#547703]">
                  Completed
                </span>
              </div>
            </div>

            <div className="space-y-4 lg:space-y-6">
              <div>
                <label className="text-[12px] lg:text-[14px] font-semibold text-black mb-2 block">
                  Event Name
                </label>
                <div className="bg-[#fafafa] px-[13px] py-[8px] rounded-[12px]">
                  <p className="text-[12px] lg:text-[14px] text-[#373737]">
                    {booking.eventName}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
                <div>
                  <label className="text-[12px] lg:text-[14px] font-semibold text-black mb-2 block">
                    Event Date
                  </label>
                  <div className="bg-[#fafafa] border border-[#f2f2f2] px-[13px] py-[8px] rounded-[12px]">
                    <p className="text-[12px] lg:text-[14px] text-[#373737]">
                      {booking.date}
                    </p>
                  </div>
                </div>
                <div>
                  <label className="text-[12px] lg:text-[14px] font-medium text-black mb-2 block">
                    Event Time
                  </label>
                  <div className="bg-[#fafafa] border border-[#f2f2f2] px-[13px] py-[8px] rounded-[12px]">
                    <p className="text-[12px] lg:text-[14px] text-[#373737]">
                      {booking.time}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[12px] lg:text-[14px] font-semibold text-black mb-2 block">
                  Venue
                </label>
                <div className="bg-[#fafafa] px-[13px] py-[8px] rounded-[12px]">
                  <p className="text-[12px] lg:text-[14px] text-[#373737]">
                    {booking.location}
                  </p>
                </div>
              </div>

              <div>
                <label className="text-[12px] lg:text-[14px] font-semibold text-black mb-2 block">
                  Event Requirements
                </label>
                <div className="bg-[#fafafa] px-[13px] py-[8px] rounded-[12px] min-h-[144px]">
                  <ul className="list-disc list-inside space-y-1">
                    {booking.eventRequirements.map((req, index) => (
                      <li
                        key={index}
                        className="text-[12px] lg:text-[14px] text-black leading-[24px]"
                      >
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="border-t border-[#d9d9d9] pt-6 lg:pt-8">
            <h2 className="text-[18px] lg:text-[20px] font-bold text-black mb-6 lg:mb-10">
              Contact Information
            </h2>
            <div className="space-y-4 lg:space-y-6">
              <div>
                <label className="text-[12px] lg:text-[14px] font-semibold text-black mb-2 block">
                  Name
                </label>
                <div className="bg-[#fafafa] px-[13px] py-[8px] rounded-[12px]">
                  <p className="text-[12px] lg:text-[14px] text-[#373737]">
                    {booking.customer.name}
                  </p>
                </div>
              </div>
              <div>
                <label className="text-[12px] lg:text-[14px] font-semibold text-black mb-2 block">
                  Phone
                </label>
                <div className="bg-[#fafafa] px-[13px] py-[8px] rounded-[12px]">
                  <p className="text-[12px] lg:text-[14px] text-[#373737]">
                    {booking.customer.phone}
                  </p>
                </div>
              </div>
              <div>
                <label className="text-[12px] lg:text-[14px] font-semibold text-black mb-2 block">
                  Email
                </label>
                <div className="bg-[#fafafa] px-[13px] py-[8px] rounded-[12px]">
                  <p className="text-[12px] lg:text-[14px] text-[#373737]">
                    {booking.customer.email}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Additional Information */}
          <div className="border-t border-[#d9d9d9] pt-6 lg:pt-8">
            <h2 className="text-[18px] lg:text-[20px] font-bold text-black mb-6 lg:mb-10">
              Additional Information
            </h2>
            <div>
              <label className="text-[12px] lg:text-[14px] font-semibold text-black mb-2 block">
                Event Requirements
              </label>
              <div className="bg-[#fafafa] px-[13px] py-[8px] rounded-[12px] min-h-[46px]">
                <p className="text-[12px] lg:text-[14px] text-black leading-[24px]">
                  {booking.additionalNotes}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Completion Notice */}
      <div className="border border-[#bfffcc] rounded-[14px] bg-[#f6fff8] p-4 lg:p-6 mb-6">
        <div className="flex items-start gap-3 mb-4">
          <CheckCircle2 className="w-5 h-5 text-[#069448] shrink-0 mt-0.5" />
          <p className="text-[14px] lg:text-[16px] text-black">
            This booking has successfully been completed. How was your experience?
          </p>
        </div>
        <div className="flex flex-col lg:flex-row gap-4">
          <button className="bg-[#600fd7] text-white px-6 py-2 rounded-[12px] text-[14px] font-medium hover:bg-[#4B0BAE] transition">
            Leave a Review
          </button>
          <button className="border border-[#600fd7] text-[#600fd7] px-6 py-2 rounded-[12px] text-[14px] font-medium hover:bg-[#600fd7]/5 transition">
            Rebook
          </button>
        </div>
      </div>
    </div>
  );
}

