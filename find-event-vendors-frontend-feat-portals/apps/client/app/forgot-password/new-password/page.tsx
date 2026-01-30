"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Eye, EyeOff } from "lucide-react";
import logo from "../../../public/fev logo white 3.png";

export default function NewPasswordPage() {
  const router = useRouter();
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    newPassword: "",
    confirmPassword: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.newPassword === formData.confirmPassword) {
      router.push("/forgot-password/success");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050A30] via-[#600FD7] to-[#9CD7FF] relative">
      {/* Logo */}
      <div className="absolute top-[29px] left-[20px]">
        <Image src={logo} alt="FEV Logo" width={184} height={62} className="w-[184px] h-[62px] lg:w-[212px] lg:h-[62px]" />
      </div>

      {/* Form Container */}
      <div className="flex items-center justify-center min-h-screen px-4 pt-[172px] lg:pt-[88px] pb-16">
        <div className="bg-white border border-[#d9d9d9] rounded-[20px] shadow-[0px_11px_3px_0px_rgba(0,0,0,0.25)] w-full max-w-[363px] lg:max-w-[528px] p-6 lg:p-[65px]">
          {/* Header */}
          <div className="mb-6 lg:mb-8">
            <h1 className="text-[24px] lg:text-[28px] font-bold text-black mb-1 lg:mb-2">
              Welcome back
            </h1>
            <p className="text-[12px] lg:text-[14px] font-medium text-[#757575]">
              Login to your account to explore vendors
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4 lg:space-y-6">
            {/* New Password */}
            <div>
              <label className="block text-[12px] lg:text-[14px] font-medium mb-2 text-black">
                New Password
              </label>
              <div className="relative">
                <input
                  type={showNewPassword ? "text" : "password"}
                  value={formData.newPassword}
                  onChange={(e) =>
                    setFormData({ ...formData, newPassword: e.target.value })
                  }
                  className="w-full border border-[#d9d9d9] rounded-xl px-4 py-2.5 lg:py-3 pr-12 text-[13px] outline-none focus:border-[#600fd7]"
                />
                <button
                  type="button"
                  onClick={() => setShowNewPassword(!showNewPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showNewPassword ? (
                    <EyeOff className="w-4 h-4 lg:w-5 lg:h-5" />
                  ) : (
                    <Eye className="w-4 h-4 lg:w-5 lg:h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-[12px] lg:text-[14px] font-medium mb-2 text-black">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="w-full border border-[#d9d9d9] rounded-xl px-4 py-2.5 lg:py-3 pr-12 text-[13px] outline-none focus:border-[#600fd7]"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showConfirmPassword ? (
                    <EyeOff className="w-4 h-4 lg:w-5 lg:h-5" />
                  ) : (
                    <Eye className="w-4 h-4 lg:w-5 lg:h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Create Password Button */}
            <button
              type="submit"
              className="w-full bg-[#600fd7] text-white py-2 rounded-xl font-medium text-[14px] lg:text-[16px] hover:bg-[#4B0BAE] transition"
            >
              Create Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
