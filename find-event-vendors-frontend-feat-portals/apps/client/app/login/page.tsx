"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormData } from "../../lib/schemas/vendor-schemas";
import logo from "../../public/fev logo white 3.png";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormData) => {
    console.log("Login data:", data);
    // Handle login logic here
  };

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

      {/* Form Container */}
      <div className="flex items-center justify-center min-h-screen px-4 pt-[72px] pb-12">
        <div className="bg-white border border-[#d9d9d9] rounded-[20px] shadow-[0px_11px_3px_0px_rgba(0,0,0,0.25)] w-full max-w-[528px] p-6 sm:p-8 md:p-10 lg:p-[65px]">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-[22px] sm:text-[24px] md:text-[26px] lg:text-[28px] font-bold text-black mb-2">
              Welcome back
            </h1>
            <p className="text-[12px] sm:text-[13px] md:text-[14px] font-medium text-[#757575]">
              Login to your account to explore vendors
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-[13px] sm:text-[14px] font-medium mb-2 text-black">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                {...register("email")}
                className={`w-full border rounded-xl px-4 py-3 text-[12px] sm:text-[13px] outline-none focus:border-[#600fd7] ${
                  errors.email ? "border-red-500" : "border-[#d9d9d9]"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-[11px] sm:text-[12px] text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-[13px] sm:text-[14px] font-medium mb-2 text-black">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  {...register("password")}
                  className={`w-full border rounded-xl px-4 py-3 pr-10 text-[12px] sm:text-[13px] outline-none focus:border-[#600fd7] ${
                    errors.password ? "border-red-500" : "border-[#d9d9d9]"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-[11px] sm:text-[12px] text-red-500">{errors.password.message}</p>
              )}
            </div>

            <div className="flex items-center justify-between text-[11px] sm:text-[12px]">
              <div className="flex items-center gap-1">
                <span className="text-black">Don&apos;t have an account?</span>
                <Link href="/onboarding" className="text-[#600fd7] font-medium">
                  Sign Up
                </Link>
              </div>
              <Link href="/forgot-password" className="text-[#600fd7]">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#600fd7] text-white py-2 rounded-xl font-medium text-[14px] sm:text-[15px] md:text-[16px] mb-4 hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Logging in..." : "Login"}
            </button>

            {/* Divider */}
            <div className="flex items-center gap-4 my-4">
              <div className="flex-1 h-px bg-[#d9d9d9]" />
              <span className="text-[14px] sm:text-[15px] md:text-[16px] font-medium text-[#1e1e1e]">
                Or
              </span>
              <div className="flex-1 h-px bg-[#d9d9d9]" />
            </div>

            {/* Google Sign In */}
            <button className="w-full border border-[#dcdcdc] rounded-xl py-2 flex items-center justify-center gap-2 hover:bg-gray-50 transition">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-[13px] sm:text-[14px] md:text-[15px] text-black">
                Sign in with Google
              </span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}



