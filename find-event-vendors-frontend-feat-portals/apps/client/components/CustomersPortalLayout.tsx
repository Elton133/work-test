"use client";

import { ReactNode, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  MessageSquare,
  Calendar,
  Heart,
  Settings,
  Bell,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import Image from "next/image";
import { useIsMobile } from "../hooks/use-mobile";

interface CustomersPortalLayoutProps {
  children: ReactNode;
}

const menuItems = [
  { name: "Home", icon: Home, href: "/customers-portal" },
  { name: "Messages", icon: MessageSquare, href: "/customers-portal/messages" },
  { name: "My Bookings", icon: Calendar, href: "/customers-portal/bookings" },
  { name: "Favourites", icon: Heart, href: "/customers-portal/favourites" },
  { name: "Settings", icon: Settings, href: "/customers-portal/settings" },
];

export default function CustomersPortalLayout({ children }: CustomersPortalLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [notificationCount] = useState(2); // TODO: Implement notification fetching
  const isMobile = useIsMobile(1024);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLogout = () => {
    // TODO: Implement logout logic
    router.push("/login");
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <header className="w-full h-[70px] bg-white shadow-[0px_0px_4px_0px_rgba(0,0,0,0.17)] fixed top-0 z-50 flex items-center justify-between px-4 lg:px-8">
        {isMobile ? (
          <>
            {/* Mobile: Hamburger on left, Logo centered, Bell/Profile on right */}
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              <Menu className="w-6 h-6" />
            </button>
            <Link href="/customers-portal" className="absolute left-1/2 -translate-x-1/2">
              <Image src="/logo-black.png" alt="FEV Logo" width={120} height={36} className="object-contain" />
            </Link>
            <div className="flex items-center gap-4">
              <button className="relative">
                <Bell className="w-[24px] h-[28px] text-black cursor-pointer" />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 min-w-[20px] flex items-center justify-center px-1.5">
                    {notificationCount > 99 ? "99+" : notificationCount}
                  </span>
                )}
              </button>
              <div className="flex items-center gap-2">
                <div className="w-[30px] h-[29px] rounded-full bg-[#ebdcff] flex items-center justify-center">
                  <span className="text-[15px] font-medium text-black">SJ</span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            {/* Desktop: Logo on left, Bell/Profile on right */}
            <Link href="/customers-portal" className="flex items-center">
              <Image src="/logo-black.png" alt="FEV Logo" width={158} height={47} className="object-contain" />
            </Link>
            <div className="flex items-center gap-6">
              <button className="relative">
                <Bell className="w-[29px] h-[33px] text-black cursor-pointer" />
                {notificationCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 min-w-[20px] flex items-center justify-center px-1.5">
                    {notificationCount > 99 ? "99+" : notificationCount}
                  </span>
                )}
              </button>
              <div className="flex items-center gap-4">
                <div className="w-[36px] h-[35px] rounded-full bg-[#ebdcff] flex items-center justify-center">
                  <span className="text-[18px] font-medium text-black">SJ</span>
                </div>
                <span className="text-[18px] font-medium text-black">Sarah Johnson</span>
              </div>
            </div>
          </>
        )}
      </header>

      <div className="flex pt-[70px]">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:flex lg:flex-col lg:w-[251px] bg-white shadow-[0px_0px_4px_0px_rgba(0,0,0,0.17)] fixed h-[calc(100vh-70px)] top-[70px]">
          <nav className="flex-1 overflow-y-auto p-6">
            <ul className="space-y-3">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");

                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className={`flex items-center gap-4 px-4 py-3 rounded-[12px] transition-colors relative ${
                        isActive
                          ? "bg-[#600fd7] text-white"
                          : "text-black hover:bg-gray-50"
                      }`}
                    >
                      <Icon className="w-[26px] h-[26px]" />
                      <span className="font-normal text-[18px]">{item.name}</span>
                      {item.name === "Messages" && notificationCount > 0 && (
                        <span className="ml-auto bg-red-500 text-white text-xs font-bold rounded-full h-5 min-w-[20px] flex items-center justify-center px-1.5">
                          {notificationCount > 99 ? "99+" : notificationCount}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="p-4 border-t border-[#f5f5f5]">
            <button
              onClick={handleLogout}
              className="flex items-center gap-4 px-4 py-3 rounded-xl text-[#600fd7] hover:bg-gray-50 transition-colors w-full"
            >
              <LogOut className="w-[32px] h-[32px]" />
              <span className="font-semibold text-[18px]">Log Out</span>
            </button>
          </div>
        </aside>

        {/* Mobile Sidebar Overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Mobile Sidebar */}
        <aside
          className={`fixed left-0 top-0 h-full w-64 bg-white border-r border-[#f5f5f5] z-50 transform transition-transform duration-300 lg:hidden ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {/* Header */}
          <div className="p-4 flex justify-between items-center border-b border-[#f5f5f5] h-[70px]">
            <Link href="/customers-portal" onClick={() => setIsSidebarOpen(false)}>
              <Image src="/logo-black.png" alt="FEV Logo" width={120} height={36} />
            </Link>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Customer Info */}
          <div className="p-4 border-b border-[#f5f5f5]">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#ebdcff] flex items-center justify-center">
                <span className="text-base font-medium text-black">SJ</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">
                  {mounted ? "Sarah Johnson" : "Loading..."}
                </p>
              </div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");

                return (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      onClick={() => setIsSidebarOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors relative ${
                        isActive
                          ? "bg-[#600fd7] text-white"
                          : "text-black hover:bg-gray-50"
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                      <span className="font-medium text-[18px]">{item.name}</span>
                      {item.name === "Messages" && notificationCount > 0 && (
                        <span className="ml-auto bg-red-500 text-white text-xs font-bold rounded-full h-5 min-w-[20px] flex items-center justify-center px-1.5">
                          {notificationCount > 99 ? "99+" : notificationCount}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="p-4 border-t border-[#f5f5f5]">
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-[#600fd7] hover:bg-gray-50 transition-colors w-full"
            >
              <LogOut className="w-6 h-6" />
              <span className="font-semibold text-[18px]">Log Out</span>
            </button>
          </div>
        </aside>

        {/* Page Content */}
        <div className="flex-1 lg:ml-[251px] w-full">
          <main className="p-4 lg:p-8">{children}</main>
        </div>
      </div>
    </div>
  );
}

