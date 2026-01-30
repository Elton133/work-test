"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "../../../../lib/components/ui/card";
import { ArrowLeft, Edit, Info } from "lucide-react";

export default function AccountSettingsPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: "Bella Mensah",
    email: "b.mensah@gmail.com",
    phone: "233 55 178 9674",
  });

  return (
    <div className="flex-1 p-4 lg:p-8 bg-white min-h-screen">
      {/* Back Button */}
      <Link
        href="/vendors-portal/settings"
        className="flex items-center gap-2 text-[#600fd7] text-[14px] mb-6 hover:underline"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Settings
      </Link>

      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-1 lg:mb-2">
          Account Information
        </h1>
        <p className="text-[14px] lg:text-[18px] font-medium text-black">
          Update your personal details and contact information
        </p>
      </div>

      {/* Account Verified Notice */}
      <Card className="border border-[#bfffcc] rounded-[14px] bg-[#f6fff8] p-4 mb-6 lg:mb-8">
        <CardContent className="p-0">
          <div className="flex items-start gap-3">
            <div className="w-[18px] h-[18px] lg:w-[20px] lg:h-[20px] bg-[#069448] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-white text-[10px]">✓</span>
            </div>
            <div>
              <p className="text-[12px] lg:text-[14px] font-bold text-black mb-1">
                Account Verified
              </p>
              <p className="text-[10px] lg:text-[12px] text-black">
                Your vendor account is active and verified. Profile changes require
                re-approval by our team.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Account Information Card */}
      <Card className="border border-[#d9d9d9] rounded-[20px] mb-6 lg:mb-8">
        <CardContent className="p-4 lg:p-6">
          <div className="flex flex-col gap-6 lg:gap-10 items-end">
            <div className="w-full space-y-4 lg:space-y-6">

              <div>
                <label className="text-[14px] font-medium text-black mb-2 block">
                  Full Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full h-[40px] px-[13px] py-[8px] bg-[#fafafa] rounded-[10px] text-[14px] text-[#1e1e1e] outline-none focus:border focus:border-[#600fd7]"
                  />
                ) : (
                  <div className="bg-[#fafafa] px-[13px] py-[8px] rounded-[10px] h-[40px] flex items-center">
                    <p className="text-[14px] text-[#1e1e1e]">{formData.name}</p>
                  </div>
                )}
              </div>

              <div>
                <label className="text-[14px] font-medium text-black mb-2 block">
                  Email Address
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full h-[40px] px-[13px] py-[8px] bg-[#fafafa] rounded-[10px] text-[14px] text-[#1e1e1e] outline-none focus:border focus:border-[#600fd7]"
                  />
                ) : (
                  <div className="bg-[#fafafa] px-[13px] py-[8px] rounded-[10px] h-[40px] flex items-center">
                    <p className="text-[14px] text-[#1e1e1e]">{formData.email}</p>
                  </div>
                )}
              </div>

              <div>
                <label className="text-[14px] font-medium text-black mb-2 block">
                  Phone Number
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    className="w-full h-[40px] px-[13px] py-[8px] bg-[#fafafa] rounded-[10px] text-[14px] text-[#1e1e1e] outline-none focus:border focus:border-[#600fd7]"
                  />
                ) : (
                  <div className="bg-[#fafafa] px-[13px] py-[8px] rounded-[10px] h-[40px] flex items-center">
                    <p className="text-[14px] text-[#1e1e1e]">{formData.phone}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="h-[35px] px-6 py-2 border border-[#600fd7] rounded-[12px] flex items-center gap-1.5 hover:bg-[#600fd7]/5"
              >
                <Edit className="w-4 h-4 text-[#600fd7]" />
                <span className="text-[14px] font-medium text-[#600fd7]">
                  Edit Information
                </span>
              </button>
              {isEditing && (
                <button
                  onClick={() => {
                    setIsEditing(false);
                    // TODO: Save changes
                  }}
                  className="h-[35px] px-6 py-2 bg-[#600fd7] rounded-[12px] text-[14px] font-medium text-white hover:bg-[#4B0BAE]"
                >
                  Save Changes
                </button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone / Delete Account Warning */}
      <Card className="border border-[#ffd5d5] rounded-[20px] bg-white">
        <CardContent className="p-4 lg:p-5">
          <div className="space-y-6 lg:space-y-8">
            <div className="flex items-start gap-3">
              <Info className="w-[20px] h-[20px] text-[#5a5a5a] flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-[14px] font-bold text-black mb-1">
                  Danger Zone
                </p>
                <p className="text-[12px] text-[#5a5a5a]">
                  Irreversible actions that affect your account. Please be certain.
                </p>
              </div>
            </div>
            <button className="w-full h-[35px] border border-[#db0000] rounded-[12px] text-[14px] font-normal text-[#db0000] hover:bg-red-50 transition-colors">
              Delete Account Permanently
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
