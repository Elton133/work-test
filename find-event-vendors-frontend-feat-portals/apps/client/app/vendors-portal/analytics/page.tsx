"use client";

import { Card, CardContent } from "../../../lib/components/ui/card";
import { Calendar, Star, Eye, TrendingUp, Info } from "lucide-react";

const stats = [
  {
    label: "Profile Views",
    value: "234",
    change: "+12%",
    period: "Last 30 days",
    icon: Eye,
    bgColor: "bg-[#c9ffda]",
    iconColor: "text-[#547703]",
  },
  {
    label: "Total Reviews",
    value: "24",
    change: "+6",
    period: "Customer Feedback",
    icon: Star,
    bgColor: "bg-[#ddedfd]",
    iconColor: "text-[#3888f7]",
  },
  {
    label: "Bookings",
    value: "12",
    change: "+5",
    period: "All time",
    icon: Calendar,
    bgColor: "bg-[#ebdcff]",
    iconColor: "text-[#600fd7]",
  },
  {
    label: "Average Rating",
    value: "4.5",
    change: "+0.2",
    period: "From 24 reviews",
    icon: Star,
    bgColor: "bg-[#fff6e3]",
    iconColor: "text-[#bf7000]",
  },
];

const recentActivity = [
  {
    id: 1,
    name: "Sarah Johnson",
    action: "sent a message",
    time: "5 min ago",
    icon: "💬",
    color: "#00a63e",
  },
  {
    id: 2,
    name: "Grace Mensah",
    action: "made a booking",
    time: "2 hours ago",
    icon: "📅",
    color: "#0d65f3",
  },
  {
    id: 3,
    name: "Michael Osei",
    action: "cancelled a booking",
    time: "1 day ago",
    icon: "📅",
    color: "#ff0000",
  },
];

export default function AnalyticsPage() {
  return (
    <div className="flex-1 p-4 lg:p-8 bg-white min-h-screen">
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-1 lg:mb-2">
          Analytics Dashboard
        </h1>
        <p className="text-[14px] lg:text-[14px] font-medium text-black">
          Here&apos;s what&apos;s happening with your business today
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mb-6 lg:mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              className={`border border-[#d9d9d9] rounded-[16px] h-[182px] lg:h-[172px] ${
                index < 2 ? "shadow-[0px_0px_4px_0px_rgba(0,0,0,0.15)]" : ""
              }`}
            >
              <CardContent className="p-4 lg:p-6 h-full flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <div
                    className={`w-[40px] h-[40px] lg:w-[47px] lg:h-[49px] rounded-[14px] ${stat.bgColor} flex items-center justify-center`}
                  >
                    <Icon className={`w-[20px] h-[20px] lg:w-[26px] lg:h-[26px] ${stat.iconColor}`} />
                  </div>
                  <span className="text-[12px] text-[#600fd7] font-normal">
                    {stat.change}
                  </span>
                </div>
                <div>
                  <p className="text-[24px] font-bold text-black mb-1">
                    {stat.value}
                  </p>
                  <p className="text-[12px] lg:text-[16px] text-black mb-1">{stat.label}</p>
                  <p className="text-[10px] text-[#0c0c0c]">{stat.period}</p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6 lg:mb-8">
        {/* Service Performance */}
        <Card className="lg:col-span-1 border border-[#d9d9d9] rounded-[16px] p-4 lg:p-6">
          <CardContent className="p-0">
            <h3 className="text-[18px] lg:text-[20px] font-bold text-black mb-1">
              Service Performance
            </h3>
            <p className="text-[12px] lg:text-[14px] text-black mb-4">
              Top performing services
            </p>
            <div className="h-[197px] bg-gray-100 rounded mb-4 flex items-center justify-center">
              <p className="text-gray-500 text-sm">Chart placeholder</p>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-black">Birthdays</span>
                <span className="text-[14px] text-black">35%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-black">Weddings</span>
                <span className="text-[14px] text-black">28%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-black">Corporate</span>
                <span className="text-[14px] text-black">20%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-black">Social Events</span>
                <span className="text-[14px] text-black">12%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[14px] text-black">Other</span>
                <span className="text-[14px] text-black">5%</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Monthly Performance */}
        <Card className="col-span-1 lg:col-span-2 border border-[#d9d9d9] rounded-[16px] p-4 lg:p-6">
          <CardContent className="p-0">
            <div className="mb-4">
              <h3 className="text-[18px] lg:text-[20px] font-bold text-black mb-1">
                Monthly Performance
              </h3>
              <p className="text-[12px] lg:text-[14px] text-black">
                Chart visualization showing bookings and reviews over time
              </p>
            </div>
            <div className="flex gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-[20px] h-[12px] bg-[#600fd7] rounded"></div>
                <span className="text-[12px] font-medium text-black">
                  Bookings
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-[20px] h-[12px] bg-[#050a30] rounded"></div>
                <span className="text-[12px] font-medium text-black">
                  Reviews
                </span>
              </div>
            </div>
            <div className="h-[200px] lg:h-[288px] bg-gray-100 rounded flex items-center justify-center">
              <p className="text-gray-500">Chart visualization placeholder</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card className="border border-[#d9d9d9] rounded-[16px] shadow-[0px_3px_8px_0px_rgba(0,0,0,0.3)] p-4 lg:p-6 mb-6 lg:mb-8">
        <CardContent className="p-0">
          <h3 className="text-[18px] lg:text-[20px] font-bold text-black mb-4">
            Recent Activity
          </h3>
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center justify-between py-3 border-b border-[#d9d9d9] last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-[40px] h-[40px] rounded-full ${activity.color === "#00a63e" ? "bg-[#f0fdf4]" : activity.color === "#0d65f3" ? "bg-[#eff6ff]" : "bg-[#faf5ff]"} flex items-center justify-center`}>
                    <span className={`text-lg ${activity.color === "#00a63e" ? "text-[#00a63e]" : activity.color === "#0d65f3" ? "text-[#0d65f3]" : "text-[#600fd7]"}`}>{activity.icon}</span>
                  </div>
                  <div>
                    <p className="text-[14px] text-black">
                      {activity.name} {activity.action}
                    </p>
                  </div>
                </div>
                <span className="text-[12px] text-[#0c0c0c]">
                  {activity.time}
                </span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Info Notice */}
      <Card className="border border-[#d9d9d9] rounded-[16px] p-4 lg:p-6">
        <CardContent className="p-0">
          <div className="flex items-start gap-3">
            <Info className="w-[20px] h-[20px] text-black mt-0.5" />
            <div>
              <p className="text-[14px] font-bold text-black mb-1">
                About Stats
              </p>
              <p className="text-[12px] text-black">
                These are basic performance metrics to help you understand your
                business activity on FEV. Profile views and response times help
                you improve customer engagement. For detailed analytics, contact
                our support team.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

