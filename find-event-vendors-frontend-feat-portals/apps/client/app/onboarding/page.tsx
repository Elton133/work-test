"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import logo from "../../public/fev logo white 3.png";

export default function OnboardingPage() {

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050A30] via-[#600FD7] to-[#9CD7FF] relative">
      {/* Logo */}
      <div className="absolute top-6 left-5">
        <Image
          src={logo}
          alt="FEV Logo"
          className="w-[160px] sm:w-[180px] md:w-[212px] h-auto"
          priority
        />
      </div>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center min-h-screen pt-[96px] pb-8 px-4">
        <div className="w-full max-w-5xl space-y-10">
          {/* Header */}
          <div className="text-center space-y-2">
            <h1 className="text-[26px] sm:text-[30px] md:text-[34px] lg:text-[38px] font-bold text-white leading-tight sm:leading-snug">
              Welcome to Our Platform
            </h1>
            <p className="mt-2 text-[14px] sm:text-[15px] md:text-[16px] font-medium text-white leading-relaxed max-w-xl mx-auto">
              Let&apos;s get started by selecting your role. Choose the option that best describes you.
            </p>
          </div>

          {/* Account Type Cards */}
          <div className="flex gap-6 lg:gap-11 justify-center flex-wrap">
            {/* Vendor Card */}
            <div className="bg-white border border-black/10 rounded-[20px] pt-8 pb-6 px-4 sm:px-6 w-full max-w-sm sm:max-w-md">
              <div className="flex flex-col items-center space-y-6 h-full">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#050A30] to-[#600FD7] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] flex items-center justify-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12">
                    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M24 8L8 16V24L24 32L40 24V16L24 8Z" fill="white" />
                      <path d="M40 32L24 40L8 32V24L24 32L40 24V32Z" fill="white" />
                    </svg>
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <h2 className="text-[20px] sm:text-[22px] md:text-[24px] font-medium text-[#101828] leading-snug">
                    Vendor
                  </h2>
                  <p className="text-[13px] sm:text-[14px] md:text-[15px] text-[#4a5565] leading-relaxed">
                    Offer your services and grow your business
                  </p>
                </div>
                <ul className="space-y-3 text-left w-full max-w-[309px]">
                  <li className="flex items-center gap-[18px]">
                    <div className="w-[6px] h-[6px] rounded-full bg-[#2b7fff] shrink-0" />
                    <span className="text-[13px] sm:text-[14px] md:text-[15px] text-[#364153] leading-relaxed">
                      Manage your bookings and appointments
                    </span>
                  </li>
                  <li className="flex items-center gap-[18px]">
                    <div className="w-[6px] h-[6px] rounded-full bg-[#2b7fff] shrink-0" />
                    <span className="text-[13px] sm:text-[14px] md:text-[15px] text-[#364153] leading-relaxed">
                      Track performance and analytics
                    </span>
                  </li>
                  <li className="flex items-center gap-[18px]">
                    <div className="w-[6px] h-[6px] rounded-full bg-[#2b7fff] shrink-0" />
                    <span className="text-[13px] sm:text-[14px] md:text-[15px] text-[#364153] leading-relaxed">
                      Connect with customers directly
                    </span>
                  </li>
                </ul>
                <Link 
                  href="/onboarding/vendor"
                  className="bg-[#600fd7] text-white px-6 py-2 rounded-xl h-9 flex items-center gap-2 hover:opacity-90 transition"
                >
                  <span className="text-[14px] sm:text-[15px] leading-[22px]">
                    Get Started
                  </span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            {/* Customer Card */}
            <div className="bg-white border border-black/10 rounded-[20px] pt-8 pb-6 px-4 sm:px-6 w-full max-w-sm sm:max-w-md">
              <div className="flex flex-col items-center space-y-6 h-full">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#050A30] via-[#600FD7] to-[#9CD7FF] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] flex items-center justify-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12">
                    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="24" cy="16" r="8" fill="white" />
                      <path d="M12 36C12 30 16.5 26 24 26C31.5 26 36 30 36 36" stroke="white" strokeWidth="2" />
                    </svg>
                  </div>
                </div>
                <div className="text-center space-y-2">
                  <h2 className="text-[20px] sm:text-[22px] md:text-[24px] font-medium text-[#101828] leading-snug">
                    Customer
                  </h2>
                  <p className="text-[13px] sm:text-[14px] md:text-[15px] text-[#4a5565] leading-relaxed">
                    Discover and book amazing services
                  </p>
                </div>
                <ul className="space-y-3 text-left w-full max-w-[313px]">
                  <li className="flex items-center gap-[18px]">
                    <div className="w-[6px] h-[6px] rounded-full bg-[#ad46ff] shrink-0" />
                    <span className="text-[13px] sm:text-[14px] md:text-[15px] text-[#364153] leading-relaxed">
                      Browse and book services easily
                    </span>
                  </li>
                  <li className="flex items-center gap-[18px]">
                    <div className="w-[6px] h-[6px] rounded-full bg-[#ad46ff] shrink-0" />
                    <span className="text-[13px] sm:text-[14px] md:text-[15px] text-[#364153] leading-relaxed">
                      Read reviews from other customers
                    </span>
                  </li>
                  <li className="flex items-center gap-[18px]">
                    <div className="w-[6px] h-[6px] rounded-full bg-[#ad46ff] shrink-0" />
                    <span className="text-[13px] sm:text-[14px] md:text-[15px] text-[#364153] leading-relaxed">
                      Manage your bookings in one place
                    </span>
                  </li>
                </ul>
                <Link 
                  href="/onboarding/customer"
                  className="bg-[#600fd7] text-white px-6 py-2 rounded-xl h-9 flex items-center gap-2 hover:opacity-90 transition"
                >
                  <span className="text-[14px] sm:text-[15px] leading-[22px]">
                    Get Started
                  </span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-[12px] sm:text-[13px] md:text-[14px] text-white leading-[18px]">
              Already have an account?{" "}
              <Link href="/login" className="font-medium underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
