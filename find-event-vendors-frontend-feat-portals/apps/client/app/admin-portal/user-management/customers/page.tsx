"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { Search, ChevronDown, MoreVertical, Users, Building2, UserCheck, UserX } from "lucide-react";

export default function AdminUserManagementCustomersPage() {
  const pathname = usePathname();
  const stats = [
    { label: "Total Users", value: "5", color: "bg-[#c9ffda]", icon: Users },
    { label: "Vendors", value: "3", color: "bg-[#9cd7ff]", icon: Building2 },
    { label: "Customers", value: "2", color: "bg-[#fff6e3]", icon: Users, border: "border-[rgba(96,15,215,0.5)]", shadow: true },
    { label: "Active Users", value: "4", color: "bg-[#ebdcff]", icon: UserCheck },
    { label: "Suspended Users", value: "1", color: "bg-[#fff2f2]", icon: UserX },
  ];

  const customers = [
    {
      id: 1,
      name: "Akua Mensah",
      email: "mensahakua@glam.com",
      role: "Customer",
      status: "Active",
      joined: "1/15/2024",
      contact: "mensahakua@glam.com",
    },
    {
      id: 2,
      name: "Erica Offei",
      email: "bella@elitecakes.com",
      role: "Customer",
      status: "Active",
      joined: "1/15/2024",
      contact: "bella@elitecakes.com",
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-[24px] lg:text-[30px] font-bold text-black mb-2">
          User Management
        </h1>
        <p className="text-[14px] lg:text-[18px] font-medium text-black">
          Manage user accounts, roles, and permissions.
        </p>
      </div>

      {/* Navigation Tabs */}
      <div className="flex flex-wrap gap-2 mb-6">
        <Link
          href="/admin-portal/user-management"
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            pathname === "/admin-portal/user-management"
              ? "bg-[#600fd7] text-white"
              : "bg-white border border-[#d9d9d9] text-black hover:bg-gray-50"
          }`}
        >
          All Roles
        </Link>
        <Link
          href="/admin-portal/user-management/vendors"
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            pathname === "/admin-portal/user-management/vendors"
              ? "bg-[#600fd7] text-white"
              : "bg-white border border-[#d9d9d9] text-black hover:bg-gray-50"
          }`}
        >
          Vendors
        </Link>
        <Link
          href="/admin-portal/user-management/customers"
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            pathname === "/admin-portal/user-management/customers"
              ? "bg-[#600fd7] text-white"
              : "bg-white border border-[#d9d9d9] text-black hover:bg-gray-50"
          }`}
        >
          Customers
        </Link>
        <Link
          href="/admin-portal/user-management/active"
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            pathname === "/admin-portal/user-management/active"
              ? "bg-[#600fd7] text-white"
              : "bg-white border border-[#d9d9d9] text-black hover:bg-gray-50"
          }`}
        >
          Active
        </Link>
        <Link
          href="/admin-portal/user-management/suspended"
          className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
            pathname === "/admin-portal/user-management/suspended"
              ? "bg-[#600fd7] text-white"
              : "bg-white border border-[#d9d9d9] text-black hover:bg-gray-50"
          }`}
        >
          Suspended
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-[35px] mb-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          const hrefs = [
            "/admin-portal/user-management",
            "/admin-portal/user-management/vendors",
            "/admin-portal/user-management/customers",
            "/admin-portal/user-management/active",
            "/admin-portal/user-management/suspended",
          ];
          const href = hrefs[index] ?? "#";
          return (
            <Link
              key={index}
              href={href}
              className={`bg-white border ${stat.border || "border-[#d9d9d9]"} rounded-[12px] p-4 lg:p-6 flex flex-col items-center cursor-pointer hover:shadow-md transition-shadow ${
                stat.shadow ? "shadow-[0px_3px_4px_0px_rgba(0,0,0,0.2)]" : ""
              }`}
            >
              <div className={`${stat.color} w-[47px] h-[47px] rounded-[12px] flex items-center justify-center mb-2`}>
                <Icon className="w-8 h-8 text-[#600fd7]" />
              </div>
              <p className="text-[24px] font-bold text-black mb-1">{stat.value}</p>
              <p className="text-[16px] font-normal text-black text-center">{stat.label}</p>
            </Link>
          );
        })}
      </div>

      {/* Filters */}
      <div className="bg-white border border-[#eaeaea] rounded-[20px] p-5 mb-6 flex flex-col lg:flex-row gap-4 lg:gap-0 items-center">
        <div className="bg-[#f7f7f7] h-[38px] rounded-[12px] flex-1 w-full lg:w-[656px] flex items-center gap-[11px] px-[17px]">
          <Search className="w-[18px] h-[18px] text-[#979797]" />
          <input
            type="text"
            placeholder="Search users..."
            className="flex-1 bg-transparent text-[14px] text-[#979797] outline-none"
          />
        </div>
        <div className="bg-[#f7f7f7] h-[38px] rounded-[12px] flex items-center justify-between pl-[13px] pr-[10px] gap-[75px] w-full lg:w-[189px] cursor-pointer">
          <span className="text-[14px] text-black">Sort Roles</span>
          <ChevronDown className="w-6 h-6 text-black" />
        </div>
        <MoreVertical className="w-6 h-6 text-black cursor-pointer" />
      </div>

      {/* Customers Table */}
      <div className="bg-white border border-[#d9d9d9] rounded-[12px] overflow-hidden">
        {/* Table Header */}
        <div className="border-b border-[#d9d9d9] px-[60px] py-3 flex items-center gap-[210px] lg:gap-[82px]">
          <span className="text-[20px] font-medium text-black">User</span>
          <div className="flex gap-[82px]">
            <span className="text-[20px] font-medium text-black">Role</span>
            <span className="text-[20px] font-medium text-black">Status</span>
            <span className="text-[20px] font-medium text-black">Joined</span>
            <span className="text-[20px] font-medium text-black">Contact</span>
            <span className="text-[20px] font-medium text-black">Actions</span>
          </div>
        </div>

        {/* Table Rows */}
        <div className="divide-y divide-[#d9d9d9]">
          {customers.map((customer) => (
            <div
              key={customer.id}
              className="px-[60px] py-4 flex items-center gap-[210px] lg:gap-[82px] hover:bg-gray-50"
            >
              <div className="flex flex-col min-w-[188px]">
                <p className="text-[18px] font-medium text-black">{customer.name}</p>
              </div>
              <div className="flex gap-[82px] items-center">
                <div className="bg-[#9cd7ff] px-[10px] py-[10px] rounded-[12px] h-[25.845px] flex items-center justify-center min-w-[84px]">
                  <span className="text-[12px] font-medium text-black">{customer.role}</span>
                </div>
                <div className="bg-[#600fd7] px-[10px] py-[10px] rounded-[12px] h-[25.845px] flex items-center justify-center min-w-[84px]">
                  <span className="text-[12px] font-medium text-white">{customer.status}</span>
                </div>
                <p className="text-[14px] font-normal text-black min-w-[66px]">{customer.joined}</p>
                <p className="text-[14px] font-normal text-[#373737] min-w-[188px]">{customer.contact}</p>
                <MoreVertical className="w-6 h-6 text-black cursor-pointer" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

