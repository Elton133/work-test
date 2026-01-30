"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import logo from "../../../public/fev logo white 3.png";

export default function PasswordSuccessPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050A30] via-[#600FD7] to-[#9CD7FF] relative">
      {/* Logo */}
      <div className="absolute top-[29px] left-[20px]">
        <Image src={logo} alt="FEV Logo" width={184} height={62} className="w-[184px] h-[62px] lg:w-[212px] lg:h-[62px]" />
      </div>

      {/* Form Container */}
      <div className="flex items-center justify-center min-h-screen px-4 pt-[91px] pb-16">
        <div className="bg-white border border-[#d9d9d9] rounded-[20px] shadow-[0px_11px_3px_0px_rgba(0,0,0,0.25)] w-full max-w-[363px] lg:max-w-[487px] p-6 lg:p-[65px]">
          {/* Success Icon */}
          <div className="flex justify-center mb-6 lg:mb-8">
            <div className="relative w-[121px] h-[121px] lg:w-[168px] lg:h-[168px]">
              <div className="absolute inset-0 bg-[#600fd7] rounded-full opacity-10" />
              <div className="absolute inset-[3.85%] bg-[#600fd7] rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-[75px] h-[75px] lg:w-[104px] lg:h-[104px] text-white" />
              </div>
            </div>
          </div>

          {/* Success Message */}
          <div className="text-center space-y-2 lg:space-y-3 mb-6 lg:mb-8">
            <h1 className="text-[20px] lg:text-[26px] font-semibold text-black">
              Password Changed!
            </h1>
            <p className="text-[12px] lg:text-[14px] font-medium text-[#757575]">
              Your password has been reset successfully.
            </p>
          </div>

          {/* Login Button */}
          <Link
            href="/login"
            className="block w-full bg-[#600fd7] text-white py-2 rounded-xl font-medium text-[14px] lg:text-[16px] text-center hover:bg-[#4B0BAE] transition"
          >
            Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
}
