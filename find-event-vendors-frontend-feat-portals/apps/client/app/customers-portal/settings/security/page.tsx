"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "../../../../lib/components/ui/card";
import { ArrowLeft, Edit, Lock, Info } from "lucide-react";

export default function CustomerSecuritySettingsPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  return (
    <div className="flex-1 bg-white min-h-screen">
      {/* Back Button */}
      <Link
        href="/customers-portal/settings"
        className="flex items-center gap-2 text-[#600fd7] text-[14px] mb-6 hover:underline"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Settings
      </Link>

      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-1 lg:mb-2">
          Security
        </h1>
        <p className="text-[14px] lg:text-[18px] font-medium text-black">
          Manage password and security settings
        </p>
      </div>

      {/* Change Password Card */}
      <Card className="border border-[#d9d9d9] rounded-[20px] mb-6 lg:mb-8">
        <CardContent className="p-4 lg:p-6">
          <div className="flex flex-col gap-6 lg:gap-10 items-end">
            <div className="w-full space-y-4 lg:space-y-6">
              <div>
                <h2 className="text-[18px] lg:text-[20px] font-bold text-black mb-1">
                  Change Password
                </h2>
                <p className="text-[14px] text-black">Update your password</p>
              </div>

              <div className="space-y-4 lg:space-y-6">
                <div>
                  <label className="text-[14px] font-medium text-black mb-2 block">
                    Current Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={formData.currentPassword}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          currentPassword: e.target.value,
                        })
                      }
                      className="w-full h-[40px] px-[13px] pl-[40px] py-[8px] bg-[#fafafa] rounded-[10px] text-[14px] text-[#1e1e1e] outline-none focus:border focus:border-[#600fd7]"
                    />
                    <Lock className="absolute left-[13px] top-1/2 -translate-y-1/2 w-[16px] h-[16px] text-gray-400" />
                  </div>
                </div>

                <div>
                  <label className="text-[14px] font-medium text-black mb-2 block">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={formData.newPassword}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          newPassword: e.target.value,
                        })
                      }
                      className="w-full h-[40px] px-[13px] pl-[40px] py-[8px] bg-[#fafafa] rounded-[10px] text-[14px] text-[#1e1e1e] outline-none focus:border focus:border-[#600fd7]"
                    />
                    <Lock className="absolute left-[13px] top-1/2 -translate-y-1/2 w-[16px] h-[16px] text-gray-400" />
                  </div>
                </div>

                <div>
                  <label className="text-[14px] font-medium text-black mb-2 block">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <input
                      type="password"
                      value={formData.confirmPassword}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          confirmPassword: e.target.value,
                        })
                      }
                      className="w-full h-[40px] px-[13px] pl-[40px] py-[8px] bg-[#fafafa] rounded-[10px] text-[14px] text-[#1e1e1e] outline-none focus:border focus:border-[#600fd7]"
                    />
                    <Lock className="absolute left-[13px] top-1/2 -translate-y-1/2 w-[16px] h-[16px] text-gray-400" />
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="h-[35px] px-6 py-2 border border-[#600fd7] rounded-[12px] flex items-center gap-1.5 hover:bg-[#600fd7]/5"
              >
                <Edit className="w-4 h-4 text-[#600fd7]" />
                <span className="text-[14px] font-medium text-[#600fd7]">Edit</span>
              </button>
              {isEditing && (
                <button
                  onClick={() => {
                    setIsEditing(false);
                    // TODO: Save password changes
                    setFormData({
                      currentPassword: "",
                      newPassword: "",
                      confirmPassword: "",
                    });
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

      {/* Danger Zone */}
      <Card className="border border-[#ffd5d5] rounded-[20px] bg-white">
        <CardContent className="p-4 lg:p-5">
          <div className="space-y-6 lg:space-y-8">
            <div className="flex items-start gap-3">
              <Info className="w-[20px] h-[20px] text-[#5a5a5a] shrink-0 mt-0.5" />
              <div>
                <p className="text-[14px] font-bold text-black mb-1">Danger Zone</p>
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

