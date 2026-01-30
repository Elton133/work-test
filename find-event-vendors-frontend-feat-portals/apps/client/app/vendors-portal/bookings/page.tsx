"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "../../../lib/components/ui/card";
import { Plus, Calendar, Clock, MapPin } from "lucide-react";
import BookingsFormModal from "../../../components/modals/BookingsFormModal";

type BookingStatus = "all" | "confirmed" | "pending" | "completed" | "cancelled";

const bookings = [
  {
    id: "BK-2025-003",
    eventName: "FEV 5th Anniversary",
    date: "October 18, 2025",
    time: "3:00PM - 10:00PM",
    location: "AICC, Accra",
    status: "completed" as const,
  },
  {
    id: "BK-2025-001",
    eventName: "Emily & David Wedding",
    date: "February 2, 2026",
    time: "10:30AM - 6:00PM",
    location: "Royal Sendchi Hotel, Keta",
    status: "confirmed" as const,
  },
  {
    id: "BK-2025-004",
    eventName: "Nessa's 6th Birthday",
    date: "December 2, 2025",
    time: "1:30PM - 3:00PM",
    location: "NOVA Academy, Westlands",
    status: "cancelled" as const,
  },
  {
    id: "BK-2025-002",
    eventName: "Kwame Asante's 50th Birthday",
    date: "December 28, 2025",
    time: "2:30PM - 7:00PM",
    location: "Bliss Gardens, Legon",
    status: "pending" as const,
  },
];

const statusColors = {
  completed: "bg-[#c9ffda] text-[#547703]",
  confirmed: "bg-[#ddedfd] text-[#0d65f3]",
  cancelled: "bg-[#fde5e5] text-[#f44336]",
  pending: "bg-[#fff6e3] text-[#bf7000]",
};

export default function BookingsPage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<BookingStatus>("all");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredBookings = bookings.filter(
    (booking) => activeFilter === "all" || booking.status === activeFilter
  );

  const handleBookingClick = (booking: typeof bookings[0]) => {
    if (booking.status === "confirmed") {
      router.push(`/vendors-portal/bookings/${booking.id}/confirmed`);
    } else if (booking.status === "pending") {
      router.push(`/vendors-portal/bookings/${booking.id}/pending`);
    } else {
      // For completed/cancelled, you might want a different page or modal
      router.push(`/vendors-portal/bookings/${booking.id}`);
    }
  };

  const filterCounts = {
    all: bookings.length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    pending: bookings.filter((b) => b.status === "pending").length,
    completed: bookings.filter((b) => b.status === "completed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  };

  return (
    <div className="flex-1 p-4 lg:p-8 bg-white min-h-screen">
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-1 lg:mb-2">Bookings</h1>
        <p className="text-[14px] lg:text-[14px] font-medium text-black">
          Manage your event bookings and schedule
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 lg:gap-4 mb-6 lg:mb-8 overflow-x-auto pb-2 -mx-4 px-4 lg:mx-0 lg:px-0">
        <button
          onClick={() => setActiveFilter("all")}
          className={`px-4 lg:px-[33px] rounded-[12px] h-[35px] text-[12px] lg:text-[14px] font-medium transition-colors whitespace-nowrap ${
            activeFilter === "all"
              ? "bg-[#600fd7] text-white"
              : "border border-[#600fd7] text-[#600fd7]"
          }`}
        >
          All Bookings ({filterCounts.all})
        </button>
        <button
          onClick={() => setActiveFilter("confirmed")}
          className={`px-4 lg:px-[33px]  rounded-[12px] h-[35px] text-[12px] lg:text-[14px] font-medium transition-colors whitespace-nowrap ${
            activeFilter === "confirmed"
              ? "bg-[#600fd7] text-white"
              : "border border-[#600fd7] text-[#600fd7]"
          }`}
        >
          Confirmed ({filterCounts.confirmed})
        </button>
        <button
          onClick={() => setActiveFilter("pending")}
          className={`px-4 lg:px-[33px]  rounded-[12px] h-[35px] text-[12px] lg:text-[14px] font-medium transition-colors whitespace-nowrap ${
            activeFilter === "pending"
              ? "bg-[#600fd7] text-white"
              : "border border-[#600fd7] text-[#600fd7]"
          }`}
        >
          Pending ({filterCounts.pending})
        </button>
        <button
          onClick={() => setActiveFilter("completed")}
          className={`px-4 lg:px-[33px]  rounded-[12px] h-[35px] text-[12px] lg:text-[14px] font-medium transition-colors whitespace-nowrap ${
            activeFilter === "completed"
              ? "bg-[#600fd7] text-white"
              : "border border-[#600fd7] text-[#600fd7]"
          }`}
        >
          Completed ({filterCounts.completed})
        </button>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#050a30] text-white px-4 lg:px-[33px] py-2 lg:py-[10px] rounded-[12px] h-[35px] text-[12px] lg:text-[14px] font-medium flex items-center gap-2 whitespace-nowrap"
        >
          <Plus className="w-3 h-3 lg:w-4 lg:h-4" />
          <span className="hidden lg:inline">Add Booking</span>
          <span className="lg:hidden">Add</span>
        </button>
      </div>

      {/* Bookings List */}
      <div className="space-y-4 lg:space-y-[18px]">
        {filteredBookings.map((booking) => (
          <Card
            key={booking.id}
            onClick={() => handleBookingClick(booking)}
            className="border border-[#d9d9d9] rounded-[12px] min-h-[140px] lg:h-[140px] cursor-pointer hover:shadow-md transition-shadow"
          >
            <CardContent className="p-4 lg:p-6 h-full flex flex-col justify-between">
              <div className="flex items-start justify-between mb-3 lg:mb-0">
                <div className="flex-1 min-w-0">
                  <h3 className="text-[16px] lg:text-[18px] font-medium text-black mb-1 lg:mb-2">
                    {booking.eventName}
                  </h3>
                  <p className="text-[12px] lg:text-[14px] font-medium text-[#5a5a5a] mb-3 lg:mb-4">
                    {booking.id}
                  </p>
                </div>
                <div
                  className={`px-2 lg:px-[10px] py-1.5 lg:py-[10px] rounded-[10px] ${statusColors[booking.status]} shrink-0 ml-2`}
                >
                  <span className="text-[10px] lg:text-[12px] font-normal capitalize">
                    {booking.status}
                  </span>
                </div>
              </div>
              <div className="flex flex-col lg:flex-row gap-2 lg:gap-[168px] items-start lg:items-center text-[#5a5a5a] text-[12px] lg:text-[14px]">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 lg:w-5 lg:h-5" />
                  <p className="font-bold">{booking.date}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 lg:w-5 lg:h-5" />
                  <p className="font-bold">{booking.time}</p>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 lg:w-5 lg:h-5" />
                  <p className="font-bold">{booking.location}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bookings Form Modal */}
      <BookingsFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={(booking) => {
          console.log("Booking submitted:", booking);
          // TODO: Handle booking submission
        }}
      />
    </div>
  );
}
