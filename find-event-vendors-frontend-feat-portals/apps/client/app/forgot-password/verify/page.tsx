"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import logo from "../../../public/fev logo white 3.png";

export default function VerifyCodePage() {
  const router = useRouter();
  const [code, setCode] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return;
    const newCode = [...code];
    newCode[index] = value;
    setCode(newCode);

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    const newCode = [...code];
    pastedData.split("").forEach((char, i) => {
      if (i < 6) {
        newCode[i] = char;
      }
    });
    setCode(newCode);
    // Focus the last filled input or the last input
    const lastIndex = Math.min(pastedData.length - 1, 5);
    inputRefs.current[lastIndex]?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (code.every((digit) => digit !== "")) {
      router.push("/forgot-password/new-password");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050A30] via-[#600FD7] to-[#9CD7FF] relative">
      {/* Logo */}
      <div className="absolute top-[29px] left-[20px]">
        <Image src={logo} alt="FEV Logo" width={184} height={62} className="w-[184px] h-[62px] lg:w-[212px] lg:h-[62px]" />
      </div>

      {/* Form Container */}
      <div className="flex items-center justify-center min-h-screen px-4 pt-[181px] lg:pt-[108px] pb-16">
        <div className="bg-white border border-[#d9d9d9] rounded-[20px] shadow-[0px_11px_3px_0px_rgba(0,0,0,0.25)] w-full max-w-[363px] lg:max-w-[528px] p-6 lg:p-[65px]">
          {/* Back Button */}
          <Link
            href="/login"
            className="flex items-center gap-2 mb-6 lg:mb-8 text-[12px] lg:text-[14px] font-medium text-black hover:underline"
          >
            <ArrowLeft className="w-[10px] h-[19px]" />
            <span>Back to login</span>
          </Link>

          {/* Header */}
          <div className="mb-6 lg:mb-8">
            <h1 className="text-[24px] lg:text-[28px] font-bold text-black mb-1 lg:mb-2">Verify code</h1>
            <p className="text-[12px] lg:text-[14px] font-medium text-[#757575]">
              An authentication code has been sent to your email.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            {/* Code Input Label */}
            <label className="block text-[12px] lg:text-[14px] font-medium mb-2 text-black">
              Enter Code
            </label>

            {/* Code Input Boxes */}
            <div className="flex gap-2 lg:gap-[18.4px] mb-4 justify-center lg:justify-start">
              {code.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  className="w-[30px] h-[35px] lg:w-[51px] lg:h-[49px] border border-[#d9d9d9] rounded-xl text-center text-[18px] lg:text-[24px] font-medium focus:border-[#600fd7] focus:outline-none"
                />
              ))}
            </div>

            {/* Resend Code */}
            <div className="mb-4 text-center lg:text-left">
              <p className="text-[12px] text-[#757575]">
                Didn&apos;t receive a code?{" "}
                <button
                  type="button"
                  className="text-[#600fd7] hover:underline"
                >
                  Resend
                </button>
              </p>
            </div>

            {/* Verify Button */}
            <button
              type="submit"
              className="w-full bg-[#600fd7] text-white py-2 rounded-xl font-medium text-[14px] lg:text-[16px] hover:bg-[#4B0BAE] transition"
            >
              Verify
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
