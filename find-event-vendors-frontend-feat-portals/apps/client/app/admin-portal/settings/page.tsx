"use client";

import { useState } from "react";
import { Edit, Trash2, Plus, RotateCcw, MoreVertical } from "lucide-react";

export default function AdminSettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [maintenanceMode, setMaintenanceMode] = useState(true);
  const [reviewAutoPublish, setReviewAutoPublish] = useState(false);
  const [vendorAutoApproval, setVendorAutoApproval] = useState(false);
  const [autoFlagLowRatings, setAutoFlagLowRatings] = useState(true);

  const [maxReviewLength, setMaxReviewLength] = useState("20");
  const [blockedKeywords, setBlockedKeywords] = useState("spam, fake, scam, etc.");

  const categories = [
    "Caterer",
    "Rentals",
    "DJ",
    "Photographer",
    "Venue",
    "Decor",
    "Florists",
    "Event Planner",
  ];

  const adminUsers = [
    {
      id: 1,
      name: "Admin User",
      role: "Super Admin",
      email: "admin@fev.com",
      status: "Suspended",
      statusColor: "bg-[#ffdcdd]",
      statusTextColor: "text-[#db0000]",
    },
    {
      id: 2,
      name: "Content Manager",
      role: "Content Admin",
      email: "content@fev.com",
      status: "Active",
      statusColor: "bg-[#dcffe3]",
      statusTextColor: "text-[#17aa41]",
    },
    {
      id: 3,
      name: "Support Team",
      role: "Support Admin",
      email: "support@fev.com",
      status: "Active",
      statusColor: "bg-[#dcffe3]",
      statusTextColor: "text-[#17aa41]",
    },
  ];

  const ToggleSwitch = ({ enabled, onChange }: { enabled: boolean; onChange: (val: boolean) => void }) => (
    <button
      type="button"
      onClick={() => onChange(!enabled)}
      className={`relative inline-flex h-[22px] w-[36px] items-center rounded-full transition-colors ${
        enabled ? "bg-[#600fd7]" : "bg-[#d9d9d9]"
      }`}
    >
      <span
        className={`inline-block h-[20px] w-[20px] transform rounded-full bg-white transition-transform ${
          enabled ? "translate-x-[14px]" : "translate-x-[1px]"
        }`}
      />
    </button>
  );

  return (
    <div>
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-2">
          Settings
        </h1>
        <p className="text-[14px] lg:text-[18px] font-medium text-black">
          Manage your account preferences and settings
        </p>
      </div>

      {/* Platform Settings */}
      <div className="border border-[#d9d9d9] rounded-[20px] p-[30px] px-[34px] mb-[50px]">
        <h2 className="text-[20px] font-bold text-black mb-10">Platform Settings</h2>
        <div className="space-y-[21px]">
          <div className="bg-white border border-[#d9d9d9] rounded-[12px] h-[78px] flex items-center justify-between px-[35px] pr-[20px]">
            <div className="flex flex-col gap-[6px]">
              <p className="text-[14px] font-medium text-black">Email Notifications</p>
              <p className="text-[12px] font-normal text-[#5a5a5a]">
                Send email notifications for approvals and updates
              </p>
            </div>
            <ToggleSwitch enabled={emailNotifications} onChange={setEmailNotifications} />
          </div>
          <div className="bg-white border border-[#d9d9d9] rounded-[12px] h-[78px] flex items-center justify-between px-[35px] pr-[20px]">
            <div className="flex flex-col gap-[6px]">
              <p className="text-[14px] font-medium text-black">Maintenance Mode</p>
              <p className="text-[12px] font-normal text-[#5a5a5a]">
                Temporarily disable public access to the platform
              </p>
            </div>
            <ToggleSwitch enabled={maintenanceMode} onChange={setMaintenanceMode} />
          </div>
          <div className="bg-white border border-[#d9d9d9] rounded-[12px] h-[78px] flex items-center justify-between px-[35px] pr-[20px]">
            <div className="flex flex-col gap-[6px]">
              <p className="text-[14px] font-medium text-black">Review Auto-Publish</p>
              <p className="text-[12px] font-normal text-[#5a5a5a]">
                Publish customer reviews without moderation
              </p>
            </div>
            <ToggleSwitch enabled={reviewAutoPublish} onChange={setReviewAutoPublish} />
          </div>
          <div className="bg-white border border-[#d9d9d9] rounded-[12px] h-[78px] flex items-center justify-between px-[35px] pr-[20px]">
            <div className="flex flex-col gap-[6px]">
              <p className="text-[14px] font-medium text-black">Vendor Auto-Approval</p>
              <p className="text-[12px] font-normal text-[#5a5a5a]">
                Automatically approve vendor registrations without review
              </p>
            </div>
            <ToggleSwitch enabled={vendorAutoApproval} onChange={setVendorAutoApproval} />
          </div>
        </div>
      </div>

      {/* Service Categories */}
      <div className="border border-[#d9d9d9] rounded-[20px] p-[30px] px-[34px] mb-[50px]">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-[20px] font-bold text-black mb-1">Service Categories</h2>
            <p className="text-[16px] font-normal text-black">
              Manage service categories on the platform
            </p>
          </div>
          <button className="bg-[#600fd7] text-white px-[29px] py-[10px] rounded-[12px] h-[35px] flex items-center gap-2 hover:opacity-90">
            <Plus className="w-[17px] h-[17px]" />
            <span className="text-[14px] font-medium">Add Category</span>
          </button>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-[15px]">
          {categories.map((category, index) => (
            <div
              key={index}
              className="bg-[#fafafa] border border-[#eaeaea] rounded-[10px] h-[31px] flex items-center justify-between px-[7px] pr-[6px]"
            >
              <div className="flex items-center gap-3">
                <input type="checkbox" className="w-4 h-4 border border-[#d7d7d7] rounded" />
                <span className="text-[12px] font-normal text-black">{category}</span>
              </div>
              <div className="flex items-center gap-[6px]">
                <button className="p-1 hover:bg-gray-200 rounded">
                  <Edit className="w-5 h-5 text-black" />
                </button>
                <button className="p-1 hover:bg-gray-200 rounded">
                  <Trash2 className="w-5 h-5 text-black" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Admin Users */}
      <div className="border border-[#d9d9d9] rounded-[20px] p-[30px] px-[34px] mb-[50px]">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-[20px] font-bold text-black mb-1">Admin Users</h2>
            <p className="text-[16px] font-normal text-black">Manage admin users</p>
          </div>
          <button className="bg-[#600fd7] text-white px-[29px] py-[10px] rounded-[12px] h-[35px] flex items-center gap-2 hover:opacity-90">
            <Plus className="w-[17px] h-[17px]" />
            <span className="text-[14px] font-medium">Add Admin</span>
          </button>
        </div>
        <div className="space-y-4">
          {adminUsers.map((admin) => (
            <div
              key={admin.id}
              className="flex items-center gap-[60px] py-2"
            >
              <p className="text-[18px] font-medium text-black min-w-[162px]">{admin.name}</p>
              <div className={`bg-[#e9f4ff] px-[10px] py-[10px] rounded-[12px] h-[26px] flex items-center justify-center min-w-[108px]`}>
                <span className="text-[12px] font-normal text-[#3888f7]">{admin.role}</span>
              </div>
              <p className="text-[16px] font-normal text-[#373737] text-center min-w-[211px]">{admin.email}</p>
              <div className={`${admin.statusColor} px-[10px] py-[10px] rounded-[12px] h-[26px] flex items-center justify-center min-w-[108px]`}>
                <span className={`text-[12px] font-normal ${admin.statusTextColor}`}>{admin.status}</span>
              </div>
              <div className="ml-auto">
                <button className="p-1 hover:bg-gray-200 rounded">
                  <MoreVertical className="w-6 h-6 text-black" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Review Moderation */}
      <div className="border border-[#d9d9d9] rounded-[20px] p-[30px] px-[34px] mb-[50px]">
        <h2 className="text-[20px] font-bold text-black mb-1">Review Moderation</h2>
        <p className="text-[16px] font-normal text-black mb-10">
          Set time targets for vendors responses
        </p>
        <div className="space-y-[21px] mb-[18px]">
          <div>
            <label className="block text-[14px] font-medium text-black mb-2">
              Maximum Review Length (characters)
            </label>
            <input
              type="text"
              value={maxReviewLength}
              onChange={(e) => setMaxReviewLength(e.target.value)}
              className="bg-[#fafafa] w-full px-[13px] py-[8px] rounded-[12px] text-[12px] text-[#373737] outline-none border-none"
            />
          </div>
          <div>
            <label className="block text-[14px] font-medium text-black mb-2">
              Blocked Keywords (comma-separated)
            </label>
            <textarea
              value={blockedKeywords}
              onChange={(e) => setBlockedKeywords(e.target.value)}
              rows={3}
              className="bg-[#fafafa] w-full px-[13px] py-[15px] rounded-[12px] text-[12px] text-[#a5a5a5] outline-none border-none resize-none"
            />
          </div>
        </div>
        <div className="bg-white border border-[#d9d9d9] rounded-[12px] h-[78px] flex items-center justify-between px-[35px] pr-[20px]">
          <div className="flex flex-col gap-[6px]">
            <p className="text-[14px] font-medium text-black">Auto-Flag Low Ratings</p>
            <p className="text-[12px] font-normal text-[#5a5a5a]">
              Automatically flag 1-star reviews for moderation
            </p>
          </div>
          <ToggleSwitch enabled={autoFlagLowRatings} onChange={setAutoFlagLowRatings} />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col lg:flex-row gap-[50px] items-center justify-center">
        <button className="bg-white border border-[#600fd7] text-[#600fd7] px-[29px] py-[10px] rounded-[12px] h-[47px] flex items-center gap-2 hover:bg-purple-50 min-w-[180px] justify-center">
          <RotateCcw className="w-3 h-3" />
          <span className="text-[14px] font-medium">Reset to Default</span>
        </button>
        <button className="bg-[#600fd7] text-white px-[29px] py-[10px] rounded-[12px] h-[47px] flex items-center justify-center hover:opacity-90 min-w-[180px]">
          <span className="text-[14px] font-medium">Save all Changes</span>
        </button>
      </div>
    </div>
  );
}

