"use client";

import { useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "../../../../lib/components/ui/card";
import { ArrowLeft, Info } from "lucide-react";

export default function CustomerNotificationsSettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState({
    booking: true,
    message: true,
    review: false,
    marketing: true,
  });
  const [smsNotifications, setSmsNotifications] = useState({
    booking: true,
    eventReminder: true,
  });
  const [pushNotifications, setPushNotifications] = useState({
    booking: true,
    message: true,
    eventReminder: true,
    reviews: true,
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
        className={`absolute top-[1px] left-[1px] w-5 h-5 bg-white rounded-full shadow transition-transform ${
          enabled ? "translate-x-[14px]" : "translate-x-0"
        }`}
      />
    </button>
  );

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

            <div className="space-y-4 lg:space-y-5">
              <div className="flex items-center justify-between py-3 border-b border-[#f3f4f6]">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1">
                    Booking Updates
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Get notified when booking status changes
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

              <div className="flex items-center justify-between py-3 border-b border-[#f3f4f6]">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1">
                    Message Notifications
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Alerts for new messages from vendors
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

              <div className="flex items-center justify-between py-3 border-b border-[#f3f4f6]">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1">
                    Review Notifications
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Get notified when vendors respond to your reviews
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

              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1">
                    Marketing Emails
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Receive tips, promotions, and updates
                  </p>
                </div>
                <ToggleSwitch
                  enabled={emailNotifications.marketing}
                  onToggle={() =>
                    setEmailNotifications({
                      ...emailNotifications,
                      marketing: !emailNotifications.marketing,
                    })
                  }
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SMS Notifications Card */}
      <Card className="border border-[#d9d9d9] rounded-[20px] mb-6 lg:mb-8">
        <CardContent className="p-4 lg:p-8">
          <div className="space-y-6 lg:space-y-10">
            <div>
              <h2 className="text-[18px] lg:text-[20px] font-bold text-black mb-1">
                SMS Notifications
              </h2>
              <p className="text-[14px] text-black">
                Receive important updates via text message
              </p>
            </div>

            <div className="space-y-4 lg:space-y-5">
              <div className="flex items-center justify-between py-3 border-b border-[#f3f4f6]">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1">
                    Booking Alerts
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Instant SMS alerts for booking updates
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

              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1">
                    Event Reminders
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Get reminders before your events
                  </p>
                </div>
                <ToggleSwitch
                  enabled={smsNotifications.eventReminder}
                  onToggle={() =>
                    setSmsNotifications({
                      ...smsNotifications,
                      eventReminder: !smsNotifications.eventReminder,
                    })
                  }
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Push Notifications Card */}
      <Card className="border border-[#d9d9d9] rounded-[20px]">
        <CardContent className="p-4 lg:p-8">
          <div className="space-y-6 lg:space-y-10">
            <div>
              <h2 className="text-[18px] lg:text-[20px] font-bold text-black mb-1">
                Push Notifications
              </h2>
              <p className="text-[14px] text-black">
                Manage notifications on your devices
              </p>
            </div>

            <div className="space-y-4 lg:space-y-5">
              <div className="flex items-center justify-between py-3 border-b border-[#f3f4f6]">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1">
                    Booking Alerts
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Instant alerts for new bookings
                  </p>
                </div>
                <ToggleSwitch
                  enabled={pushNotifications.booking}
                  onToggle={() =>
                    setPushNotifications({
                      ...pushNotifications,
                      booking: !pushNotifications.booking,
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between py-3 border-b border-[#f3f4f6]">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1">
                    Message Alerts
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Instant alerts for new messages
                  </p>
                </div>
                <ToggleSwitch
                  enabled={pushNotifications.message}
                  onToggle={() =>
                    setPushNotifications({
                      ...pushNotifications,
                      message: !pushNotifications.message,
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between py-3 border-b border-[#f3f4f6]">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1">
                    Event Reminders
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Get reminders before your events
                  </p>
                </div>
                <ToggleSwitch
                  enabled={pushNotifications.eventReminder}
                  onToggle={() =>
                    setPushNotifications({
                      ...pushNotifications,
                      eventReminder: !pushNotifications.eventReminder,
                    })
                  }
                />
              </div>

              <div className="flex items-center justify-between py-3">
                <div>
                  <p className="text-[14px] font-medium text-black mb-1">
                    Review Updates
                  </p>
                  <p className="text-[12px] text-[#5a5a5a]">
                    Get notified when vendors respond to reviews
                  </p>
                </div>
                <ToggleSwitch
                  enabled={pushNotifications.reviews}
                  onToggle={() =>
                    setPushNotifications({
                      ...pushNotifications,
                      reviews: !pushNotifications.reviews,
                    })
                  }
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

