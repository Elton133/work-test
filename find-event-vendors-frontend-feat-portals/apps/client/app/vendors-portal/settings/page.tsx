"use client";

import Link from "next/link";
import { Card, CardContent } from "../../../lib/components/ui/card";
import {
  User,
  Building2,
  Bell,
  Shield,
  ChevronRight,
} from "lucide-react";

const settingsItems = [
  {
    id: "account",
    name: "Account",
    icon: User,
    href: "/vendors-portal/settings/account",
    description: "Manage your personal account information",
  },
  {
    id: "business",
    name: "Business Details",
    icon: Building2,
    href: "/vendors-portal/settings/business",
    description: "Update your business information and details",
  },
  {
    id: "notifications",
    name: "Notifications",
    icon: Bell,
    href: "/vendors-portal/settings/notifications",
    description: "Configure your notification preferences",
  },
  {
    id: "security",
    name: "Security",
    icon: Shield,
    href: "/vendors-portal/settings/security",
    description: "Manage password and security settings",
  },
];

export default function SettingsPage() {
  return (
    <div className="flex-1 p-4 lg:p-8 bg-white min-h-screen">
      {/* Header */}
      <div className="mb-6 lg:mb-8">
        <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-1 lg:mb-2">Settings</h1>
        <p className="text-[14px] lg:text-[18px] font-medium text-black">
          Manage your account preferences and settings
        </p>
      </div>

      {/* Settings Menu */}
      <div className="space-y-3 lg:space-y-0">
        {settingsItems.map((item) => {
          const Icon = item.icon;
          return (
            <Card key={item.id} className="border border-[#d9d9d9] rounded-[16px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)] mb-2">
              <CardContent className="p-4 lg:p-0">
                <Link
                  href={item.href}
                  className="flex items-center gap-4 lg:gap-6 px-4 lg:px-[30px] py-3 lg:py-[35px] hover:bg-gray-50 transition-colors rounded-[16px]"
                >
                  <div className="w-[48px] h-[48px] rounded-[14px] bg-[#eff6ff] flex items-center justify-center flex-shrink-0">
                    <Icon className="w-[24px] h-[24px] text-[#0d65f3]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[16px] lg:text-[20px] font-bold text-black mb-1">
                      {item.name}
                    </h3>
                    <p className="text-[12px] lg:text-[14px] text-black">
                      {item.description}
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </Link>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

