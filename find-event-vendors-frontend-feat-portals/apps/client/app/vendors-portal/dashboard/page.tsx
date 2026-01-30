"use client";

import Link from "next/link";
import { 
  ArrowUpRight,
  Star,
  CheckCircle2,
  MessageSquare,
  Calendar
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../lib/components/ui/card";

export default function DashboardPage() {
  const stats = [
    { label: "Profile Views", value: "234", change: "+12%", icon: MessageSquare, color: "bg-[#ddedfd]" },
    { label: "New Messages", value: "8", change: "+3", icon: MessageSquare, color: "bg-[#ddedfd]" },
    { label: "Average Rating", value: "4.5", change: "0.2", icon: Star, color: "bg-[#fff6e3]" },
    { label: "Bookings", value: "12", change: "+5", icon: Calendar, color: "bg-[#ebdcff]" },
  ];

  const recentMessages = [
    { name: "Sarah Johnson", initials: "SJ", message: "Hi, I'm interested in your catering for my wedding", time: "5 min ago", color: "#92b937" },
    { name: "Michael Osei", initials: "MO", message: "What are your rates for a corporate event?", time: "2 hours ago", color: "#fb8989" },
    { name: "Grace Mensah", initials: "GM", message: "Thank you for the amazing cakes!", time: "1 day ago", color: "#1e1e1e" },
  ];

  const recentReviews = [
    { name: "Ama Darko", initials: "AD", rating: 5, comment: "Absolutely amazing! The cakes were beautiful and delicious.", time: "3 days ago", color: "#600fd7" },
    { name: "Kwame Asante", initials: "KA", rating: 5, comment: "Professional service and great quality. Highly recommend!", time: "2 weeks ago", color: "#da8814" },
    { name: "Efua Mensah", initials: "EM", rating: 4, comment: "Good service, would book again for future events.", time: "1 month ago", color: "#3888f7" },
  ];

  return (
    <div>
      {/* Welcome Section */}
      <div className="mb-6 lg:mb-8">
        <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-1 lg:mb-2">
          Welcome back, Bella Cakes
        </h1>
        <p className="text-[14px] lg:text-[14px] font-medium text-black">
          Here&apos;s what&apos;s happening with your business today
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-6 mb-6 lg:mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="border border-[#d9d9d9]">
              <CardContent className="p-4 lg:p-6">
                <div className="flex items-center justify-between mb-3 lg:mb-4">
                  <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                    <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-[#600fd7]" />
                  </div>
                  <span className="text-[10px] lg:text-[12px] text-[#600fd7]">{stat.change}</span>
                </div>
                <p className="text-[20px] lg:text-[24px] font-bold text-black mb-1">{stat.value}</p>
                <p className="text-[12px] lg:text-[16px] text-black">{stat.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Recent Messages */}
        <Card className="lg:col-span-2 border border-[#d9d9d9]">
          <CardHeader className="flex flex-row items-center justify-between p-4 lg:p-6">
            <CardTitle className="text-[18px] lg:text-[20px]">Recent Messages</CardTitle>
            <Link href="/vendors-portal/messages" className="flex items-center gap-2 text-[#600fd7] text-[14px] lg:text-[18px]">
              <span>View all</span>
              <ArrowUpRight className="w-4 h-4 lg:w-5 lg:h-5" />
            </Link>
          </CardHeader>
          <CardContent className="space-y-3 lg:space-y-4 p-4 lg:p-6 pt-0">
            {recentMessages.map((msg, index) => (
              <div key={index} className="border border-[#d9d9d9] rounded-xl p-3 lg:p-4 hover:shadow-md transition">
                <div className="flex items-start gap-3 lg:gap-4">
                  <div 
                    className="w-10 h-10 lg:w-9 lg:h-9 rounded-full flex items-center justify-center text-white text-[16px] lg:text-[18px] font-semibold shrink-0"
                    style={{ backgroundColor: msg.color }}
                  >
                    {msg.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="text-[16px] lg:text-[18px] font-medium text-black truncate">{msg.name}</p>
                      <span className="text-[10px] lg:text-[10px] text-[#0c0c0c] shrink-0 ml-2">{msg.time}</span>
                    </div>
                    <p className="text-[12px] lg:text-[14px] text-black line-clamp-2">{msg.message}</p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Profile Completion */}
        <Card className="border border-[#d9d9d9]">
          <CardHeader className="p-4 lg:p-6">
            <CardTitle className="text-[18px] lg:text-[20px]">Profile Completion</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 p-4 lg:p-6 pt-0">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[12px] lg:text-[14px] text-black">Overall</span>
                <span className="text-[12px] lg:text-[14px] text-[#600fd7]">80%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-[#600fd7] h-2 rounded-full" style={{ width: "80%" }} />
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[12px] lg:text-[14px] text-black">Account Information</span>
                <CheckCircle2 className="w-4 h-4 text-[#8a38f5]" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12px] lg:text-[14px] text-black">Business Information</span>
                <CheckCircle2 className="w-4 h-4 text-[#8a38f5]" />
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[12px] lg:text-[14px] text-black">Product showcase</span>
                <Link href="#" className="text-[12px] lg:text-[14px] text-[#8a38f5]">Add</Link>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Reviews */}
      <Card className="mt-4 lg:mt-6 border border-[#d9d9d9]">
        <CardHeader className="flex flex-row items-center justify-between p-4 lg:p-6">
          <CardTitle className="text-[18px] lg:text-[20px]">Recent Reviews</CardTitle>
          <Link href="/vendors-portal/reviews" className="flex items-center gap-2 text-[#600fd7] text-[14px] lg:text-[18px]">
            <span>View all</span>
            <ArrowUpRight className="w-4 h-4 lg:w-5 lg:h-5" />
          </Link>
        </CardHeader>
        <CardContent className="space-y-3 lg:space-y-4 p-4 lg:p-6 pt-0">
          {recentReviews.map((review, index) => (
            <div key={index} className="border border-[#d9d9d9] rounded-xl p-3 lg:p-4">
              <div className="flex items-start gap-3 lg:gap-4">
                <div 
                  className="w-10 h-10 lg:w-9 lg:h-9 rounded-full flex items-center justify-center text-white text-[16px] lg:text-[18px] font-semibold shrink-0"
                  style={{ backgroundColor: review.color }}
                >
                  {review.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-[16px] lg:text-[18px] font-medium text-black">{review.name}</p>
                    <div className="flex items-center gap-0.5 lg:gap-1 shrink-0 ml-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 lg:w-5 lg:h-5 ${
                            i < review.rating ? "fill-[#600fd7] text-[#600fd7]" : "text-gray-300"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[12px] lg:text-[14px] text-[#5a5a5a] mb-1">{review.comment}</p>
                  <span className="text-[10px] text-[#0c0c0c]">{review.time}</span>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
