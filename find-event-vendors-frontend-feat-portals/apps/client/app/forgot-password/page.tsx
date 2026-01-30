"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { forgotPasswordSchema, type ForgotPasswordFormData } from "../../lib/schemas/vendor-schemas";
import logo from "../../public/fev logo white 3.png";

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [useEmail, setUseEmail] = useState(true);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setValue,
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
      phone: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    console.log("Forgot password data:", data);
    // Navigate to verify code page
    router.push("/forgot-password/verify");
  };

  const handleToggle = () => {
    if (useEmail) {
      setValue("email", "");
    } else {
      setValue("phone", "");
    }
    setUseEmail(!useEmail);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050A30] via-[#600FD7] to-[#9CD7FF] relative">
      {/* Logo */}
      <div className="absolute top-[29px] left-[20px]">
        <Image src={logo} alt="FEV Logo" width={184} height={62} className="w-[184px] h-[62px] lg:w-[212px] lg:h-[62px]" />
      </div>

      {/* Form Container */}
      <div className="flex items-center justify-center min-h-screen px-4 pt-[121px] lg:pt-[57px] pb-16">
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
            <h1 className="text-[24px] lg:text-[28px] font-bold text-black mb-1 lg:mb-2">
              Forgot your password?
            </h1>
            <p className="text-[12px] lg:text-[14px] font-medium text-[#757575]">
              {useEmail
                ? "Enter your email to reset your password"
                : "Enter your phone number to reset your password"}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Input Field */}
            <div className="mb-4">
              <label className="block text-[12px] lg:text-[14px] font-medium mb-2 text-black">
                {useEmail ? "Email" : "Phone number"}
              </label>
              {useEmail ? (
                <>
                  <input
                    type="email"
                    placeholder="kofiinti8@gmail.com"
                    {...register("email")}
                    className={`w-full border rounded-xl px-4 py-2.5 lg:py-3 text-[13px] outline-none focus:border-[#600fd7] ${
                      errors.email ? "border-red-500" : "border-[#d9d9d9]"
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1 text-[12px] text-red-500">
                      {errors.email.message}
                    </p>
                  )}
                </>
              ) : (
                <>
                  <input
                    type="tel"
                    placeholder="+233 55 125 7856"
                    {...register("phone")}
                    className={`w-full border rounded-xl px-4 py-2.5 lg:py-3 text-[13px] outline-none focus:border-[#600fd7] ${
                      errors.phone ? "border-red-500" : "border-[#d9d9d9]"
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-[12px] text-red-500">
                      {errors.phone.message}
                    </p>
                  )}
                </>
              )}
              <button
                type="button"
                onClick={handleToggle}
                className="mt-2 text-[12px] text-[#600fd7] float-right hover:underline"
              >
                {useEmail ? "Use phone number" : "Use email"}
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#600fd7] text-white py-2 rounded-xl font-medium text-[14px] lg:text-[16px] mb-4 hover:bg-[#4B0BAE] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Submitting..." : "Submit"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 my-4">
            <div className="flex-1 h-px bg-[#d9d9d9]" />
            <span className="text-[14px] lg:text-[16px] font-medium text-[#1e1e1e]">Or</span>
            <div className="flex-1 h-px bg-[#d9d9d9]" />
          </div>

          {/* Google Sign In */}
          <button className="w-full border border-[#dcdcdc] rounded-xl py-2 flex items-center justify-center gap-2 hover:bg-gray-50 transition">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span className="text-[13px] lg:text-[15px] text-black">Sign in with Google</span>
          </button>
        </div>
      </div>
    </div>
  );
}
