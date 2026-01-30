"use client";

import Link from "next/link";
import { Card, CardContent } from "../../../../lib/components/ui/card";
import { ArrowLeft, Calendar } from "lucide-react";

export default function CalendarSettingsPage() {
  // This is a placeholder calendar page
  // You can integrate a calendar library like react-calendar or fullcalendar here

  return (
    <div className="flex-1 p-8 bg-white min-h-screen">
      {/* Back Button */}
      <Link
        href="/vendors-portal/settings"
        className="flex items-center gap-2 text-[#600fd7] text-[14px] mb-6 hover:underline"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Settings
      </Link>

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-[30px] font-bold text-black mb-2">Calendar</h1>
        <p className="text-[18px] font-medium text-black">
          View and manage your booking schedule
        </p>
      </div>

      {/* Calendar Card */}
      <Card className="border border-[#d9d9d9] rounded-[20px]">
        <CardContent className="p-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <Calendar className="w-16 h-16 text-[#600fd7] mx-auto mb-4" />
              <p className="text-[18px] text-[#5a5a5a]">
                Calendar view coming soon
              </p>
              <p className="text-[14px] text-[#5a5a5a] mt-2">
                This will display your bookings in a calendar format
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

