"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "../../../../lib/components/ui/card";
import { ArrowLeft, Edit, Info, Check } from "lucide-react";

export default function BusinessSettingsPage() {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    businessName: "Bella Cakes",
    categories: ["Florists"],
    primaryLocation: "",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  });

  const allCategories = [
    "Caterer",
    "DJ",
    "Photographer",
    "Rentals",
    "Florists",
    "Venue",
    "Event Planner",
  ];

  const toggleCategory = (category: string) => {
    if (formData.categories.includes(category)) {
      setFormData({
        ...formData,
        categories: formData.categories.filter((c) => c !== category),
      });
    } else {
      setFormData({
        ...formData,
        categories: [...formData.categories, category],
      });
    }
  };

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
      <div className="mb-8">
        <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-1 lg:mb-2">Settings</h1>
          <p className="text-[14px] lg:text-[18px] font-medium text-black">
          Manage your account preferences and settings
        </p>
      </div>

      {/* Business Information Card */}
      <Card className="border border-[#d9d9d9] rounded-[20px] mb-6 lg:mb-8">
        <CardContent className="p-4 lg:p-6">
          <div className="flex flex-col gap-6 lg:gap-10 items-end">
            <div className="w-full space-y-4 lg:space-y-6">
              <div>
                <h2 className="text-[20px] font-bold text-black mb-1">
                  Business Information
                </h2>
                <p className="text-[16px] text-black">
                  Update your business details
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-[14px] font-medium text-black mb-2 block">
                    Business Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.businessName}
                      onChange={(e) =>
                        setFormData({ ...formData, businessName: e.target.value })
                      }
                      className="w-full h-[31px] px-[13px] py-[8px] bg-[#fafafa] rounded-[12px] text-[12px] text-[#373737] outline-none focus:border focus:border-[#600fd7]"
                    />
                  ) : (
                    <div className="bg-[#fafafa] px-[13px] py-[8px] rounded-[12px] h-[31px] flex items-center">
                      <p className="text-[12px] text-[#373737]">{formData.businessName}</p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-[14px] font-medium text-black mb-2 block">
                    Business Category
                  </label>
                  <div className="grid grid-cols-2 gap-4">
                    {allCategories.map((category) => (
                      <div
                        key={category}
                        onClick={() => isEditing && toggleCategory(category)}
                        className={`bg-[#fafafa] border border-[#f2f2f2] rounded-[12px] px-[13px] py-[8px] flex items-center gap-3 ${
                          isEditing ? "cursor-pointer hover:border-[#600fd7]" : ""
                        }`}
                      >
                        <div
                          className={`w-[11px] h-[11px] border border-[#d3d3d3] rounded-[2px] flex items-center justify-center ${
                            formData.categories.includes(category)
                              ? "bg-[#d3d3d3]"
                              : "bg-[#fafafa]"
                          }`}
                        >
                          {formData.categories.includes(category) && (
                            <Check className="w-[11px] h-[11px] text-white" />
                          )}
                        </div>
                        <span className="text-[12px] text-[#373737]">{category}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[14px] font-medium text-black mb-2 block">
                    Primary Location
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={formData.primaryLocation}
                      onChange={(e) =>
                        setFormData({ ...formData, primaryLocation: e.target.value })
                      }
                      placeholder="Enter location"
                      className="w-full h-[31px] px-[13px] py-[8px] bg-[#fafafa] rounded-[12px] text-[12px] text-[#373737] outline-none focus:border focus:border-[#600fd7]"
                    />
                  ) : (
                    <div className="bg-[#fafafa] px-[13px] py-[8px] rounded-[12px] h-[31px] flex items-center">
                      <p className="text-[12px] text-[#373737]">
                        {formData.primaryLocation || "Not set"}
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-[14px] font-medium text-black mb-2 block">
                    Business Description
                  </label>
                  {isEditing ? (
                    <textarea
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                      rows={5}
                      className="w-full px-[13px] py-[13px] bg-[#fafafa] rounded-[12px] text-[12px] text-black outline-none focus:border focus:border-[#600fd7] resize-y"
                    />
                  ) : (
                    <div className="bg-[#fafafa] px-[13px] py-[13px] rounded-[12px] min-h-[134px]">
                      <p className="text-[12px] text-black leading-[19px] tracking-[1px]">
                        {formData.description}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-[18px]">
              <button
                onClick={() => setIsEditing(!isEditing)}
                className="h-[32px] px-[29px] py-[10px] border border-[#600fd7] rounded-[12px] flex items-center gap-1.5 hover:bg-[#600fd7]/5"
              >
                <Edit className="w-3 h-3 text-[#600fd7]" />
                <span className="text-[14px] font-medium text-[#600fd7]">Edit</span>
              </button>
              {isEditing && (
                <button
                  onClick={() => {
                    setIsEditing(false);
                    // TODO: Save changes
                  }}
                  className="h-[32px] px-[29px] py-[10px] bg-[#600fd7] rounded-[12px] text-[12px] font-medium text-white hover:bg-[#4B0BAE]"
                >
                  Save Changes
                </button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Re-approval Notice */}
      <Card className="border border-[#ffd5d5] rounded-[20px] bg-white">
        <CardContent className="p-4 lg:p-5">
          <div className="flex items-start gap-3">
            <Info className="w-[20px] h-[20px] text-[#5a5a5a] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[14px] font-bold text-black mb-1">
                Changes Require Re-approval
              </p>
              <p className="text-[12px] text-black">
                Any updates to your business information will require admin approval
                before being visible to customers. This usually takes 24-48 hours.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
