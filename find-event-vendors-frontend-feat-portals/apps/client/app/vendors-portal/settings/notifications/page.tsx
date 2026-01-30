"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "../../../../lib/components/ui/card";
import { ArrowLeft, Info } from "lucide-react";

export default function NotificationsSettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState({
    booking: true,
    message: true,
    review: true,
  });
  const [smsNotifications, setSmsNotifications] = useState({
    booking: true,
  });

  const ToggleSwitch = ({
    enabled,
    onToggle,
  }: {
    enabled: boolean;
    onToggle: () => void;
  }) => (
    <button
      onClick={onToggle}
      className={`relative w-9 h-[22px] rounded-full transition-colors ${
        enabled ? "bg-[#600fd7]" : "bg-gray-300"
      }`}
    >
      <span
        className={`absolute top-[1px] left-[1px] w-5 h-5 bg-white rounded-full transition-transform ${
          enabled ? "translate-x-[14px]" : "translate-x-0"
        }`}
      />
    </button>
  );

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
          Notifications
        </h1>
        <p className="text-[14px] lg:text-[18px] font-medium text-black">
          Control how you receive updates and alerts
        </p>
      </div>

      {/* Email Notifications Card */}
      <Card className="border border-[#d9d9d9] rounded-[20px] mb-6 lg:mb-8">
        <CardContent className="p-4 lg:p-8">
          <div className="space-y-6 lg:space-y-10">
            <div>
              <h2 className="text-[18px] lg:text-[20px] font-bold text-black mb-1">
                Email Notifications
              </h2>
              <p className="text-[14px] text-black">
                Choose what updates you want to receive via email
              </p>
            </div>

            <div className="space-y-5">
              <div className="bg-white border border-[#d9d9d9] rounded-[12px] p-4 flex items-center justify-between">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1.5">
                    Booking Notifications
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Get notified when customers request your services
                  </p>
                </div>
                <ToggleSwitch
                  enabled={emailNotifications.booking}
                  onToggle={() =>
                    setEmailNotifications({
                      ...emailNotifications,
                      booking: !emailNotifications.booking,
                    })
                  }
                />
              </div>

              <div className="bg-white border border-[#d9d9d9] rounded-[12px] p-4 flex items-center justify-between">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1.5">
                    Message Notifications
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Get notified when clients send you messages
                  </p>
                </div>
                <ToggleSwitch
                  enabled={emailNotifications.message}
                  onToggle={() =>
                    setEmailNotifications({
                      ...emailNotifications,
                      message: !emailNotifications.message,
                    })
                  }
                />
              </div>

              <div className="bg-white border border-[#d9d9d9] rounded-[12px] p-4 flex items-center justify-between">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1.5">
                    Review Notifications
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Get notified when clients leave reviews
                  </p>
                </div>
                <ToggleSwitch
                  enabled={emailNotifications.review}
                  onToggle={() =>
                    setEmailNotifications({
                      ...emailNotifications,
                      review: !emailNotifications.review,
                    })
                  }
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SMS Notifications Card */}
      <Card className="border border-[#d9d9d9] rounded-[20px] mb-8">
        <CardContent className="p-8">
          <div className="space-y-10">
            <div>
              <h2 className="text-[20px] font-bold text-black mb-1">
                SMS Notifications
              </h2>
              <p className="text-[16px] text-black">
                Receive important updates via text message
              </p>
            </div>

            <div className="space-y-5">
              <div className="bg-white border border-[#d9d9d9] rounded-[12px] p-4 flex items-center justify-between">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1.5">
                    Booking SMS
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Text alerts for bookings
                  </p>
                </div>
                <ToggleSwitch
                  enabled={smsNotifications.booking}
                  onToggle={() =>
                    setSmsNotifications({
                      ...smsNotifications,
                      booking: !smsNotifications.booking,
                    })
                  }
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Delete Account Warning */}
      <Card className="border border-[#ffd5d5] rounded-[20px] bg-white">
        <CardContent className="p-4 lg:p-5">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <Info className="w-[23px] h-[23px] text-[#5a5a5a]" />
              <p className="text-[14px] text-[#5a5a5a]">
                Irreversible actions that affect your account. Please be certain.
              </p>
            </div>
            <button className="w-full h-[37px] border border-[#db0000] rounded-[12px] text-[12px] font-normal text-[#db0000] hover:bg-red-50 transition-colors">
              Delete Account
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
