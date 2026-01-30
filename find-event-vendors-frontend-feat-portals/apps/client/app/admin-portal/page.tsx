"use client";

import { Users, Building2, FileText, TrendingUp, Clock, Eye } from "lucide-react";

export default function AdminDashboardPage() {
  const stats = [
    { 
      label: "Total Users", 
      value: "1,385", 
      change: "+12%", 
      icon: Users, 
      color: "bg-[#ddedfd]" 
    },
    { 
      label: "Total Vendors", 
      value: "20", 
      change: "+5%", 
      icon: Building2, 
      color: "bg-[#fff6e3]" 
    },
    { 
      label: "Pending Reviews", 
      value: "8", 
      change: "+5", 
      icon: FileText, 
      color: "bg-[#ebdcff]" 
    },
    { 
      label: "Active Users", 
      value: "12", 
      change: "+8%", 
      icon: TrendingUp, 
      color: "bg-[#ddedfd]" 
    },
    { 
      label: "Avg Response Time", 
      value: "3.2hrs", 
      change: "-15%", 
      icon: Clock, 
      color: "bg-[#fff6e3]" 
    },
  ];

  const recentActivity = [
    { 
      icon: Eye, 
      title: "Elite Catering Co. registered as a vendor", 
      time: "5 min ago" 
    },
    { 
      icon: FileText, 
      title: "Perfect Photos Studio submitted a profile update", 
      time: "2 hours ago" 
    },
    { 
      icon: Clock, 
      title: "Dream Wedding Planners vendor profile approved", 
      time: "1 day ago" 
    },
    { 
      icon: Clock, 
      title: "Party Rentals Plus review flagged", 
      time: "1 day ago" 
    },
  ];

  return (
    <div>
      {/* Welcome Section */}
      <div className="mb-6 lg:mb-8">
        <h1 className="text-[24px] lg:text-[42px] font-bold text-black mb-1 lg:mb-2">
          Admin Dashboard
        </h1>
        <p className="text-[14px] lg:text-[25px] font-medium text-black">
          Welcome back! Here&apos;s what&apos;s happening with your platform.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-6 mb-6 lg:mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white border border-[#d9d9d9] rounded-xl p-4 lg:p-6">
              <div className="flex items-center justify-between mb-3 lg:mb-4">
                <div className={`w-10 h-10 lg:w-12 lg:h-12 rounded-xl ${stat.color} flex items-center justify-center`}>
                  <Icon className="w-5 h-5 lg:w-6 lg:h-6 text-[#600fd7]" />
                </div>
                <span className="text-[10px] lg:text-[15px] text-[#600fd7]">{stat.change}</span>
              </div>
              <p className="text-[20px] lg:text-[29px] font-bold text-black mb-1">{stat.value}</p>
              <p className="text-[12px] lg:text-[19px] text-black">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-6 lg:mb-8">
        {/* Vendor Approvals Chart */}
        <div className="bg-white border border-[#d9d9d9] rounded-xl p-4 lg:p-6">
          <div className="mb-4 lg:mb-6">
            <h2 className="text-[18px] lg:text-[30px] font-bold text-black mb-2">
              Vendor Approvals (This Month)
            </h2>
            <p className="text-[12px] lg:text-[17px] text-gray-600">
              Chart visualization showing approved and rejected vendors over time
            </p>
          </div>
          {/* Placeholder for chart */}
          <div className="h-[200px] lg:h-[308px] bg-gray-100 rounded-lg flex items-center justify-center">
            <p className="text-gray-500 text-sm lg:text-base">Chart visualization</p>
          </div>
        </div>

        {/* User Growth Chart */}
        <div className="bg-white border border-[#d9d9d9] rounded-xl p-4 lg:p-6">
          <div className="mb-4 lg:mb-6">
            <h2 className="text-[18px] lg:text-[30px] font-bold text-black mb-2">
              User Growth
            </h2>
            <p className="text-[12px] lg:text-[17px] text-gray-600">
              Chart visualization showing user growth over time
            </p>
          </div>
          {/* Placeholder for chart */}
          <div className="h-[200px] lg:h-[308px] bg-gray-100 rounded-lg flex items-center justify-center">
            <p className="text-gray-500 text-sm lg:text-base">Chart visualization</p>
          </div>
        </div>
      </div>

      {/* Vendor Categories and Total Bookings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6 mb-6 lg:mb-8">
        {/* Vendor Categories */}
        <div className="bg-white border border-[#d9d9d9] rounded-xl p-4 lg:p-6">
          <div className="mb-4 lg:mb-6">
            <h2 className="text-[18px] lg:text-[30px] font-bold text-black mb-2">
              Vendor Categories
            </h2>
            <p className="text-[12px] lg:text-[17px] text-gray-600">
              Chart visualization showing categories of vendors on the platform
            </p>
          </div>
          {/* Placeholder for chart */}
          <div className="h-[200px] lg:h-[308px] bg-gray-100 rounded-lg flex items-center justify-center">
            <p className="text-gray-500 text-sm lg:text-base">Chart visualization</p>
          </div>
        </div>

        {/* Total Bookings */}
        <div className="bg-white border border-[#d9d9d9] rounded-xl p-4 lg:p-6">
          <div className="mb-4 lg:mb-6">
            <h2 className="text-[18px] lg:text-[30px] font-bold text-black mb-2">
              Total Bookings
            </h2>
            <p className="text-[12px] lg:text-[17px] text-gray-600">
              Chart visualization showing total bookings over time
            </p>
          </div>
          {/* Placeholder for chart */}
          <div className="h-[200px] lg:h-[308px] bg-gray-100 rounded-lg flex items-center justify-center">
            <p className="text-gray-500 text-sm lg:text-base">Chart visualization</p>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white border border-[#d9d9d9] rounded-xl p-4 lg:p-6">
        <h2 className="text-[18px] lg:text-[24px] font-bold text-black mb-4 lg:mb-6">
          Recent Activity
        </h2>
        <div className="space-y-3 lg:space-y-4">
          {recentActivity.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <div key={index} className="border border-[#d9d9d9] rounded-xl p-3 lg:p-4 flex items-start gap-3 lg:gap-4">
                <div className="w-10 h-10 lg:w-[37px] lg:h-[36px] rounded-full bg-[#ebdcff] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 lg:w-[18px] lg:h-[18px] text-[#600fd7]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[14px] lg:text-[22px] font-medium text-black mb-1">
                    {activity.title}
                  </p>
                  <span className="text-[10px] lg:text-[15px] text-gray-600">{activity.time}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

