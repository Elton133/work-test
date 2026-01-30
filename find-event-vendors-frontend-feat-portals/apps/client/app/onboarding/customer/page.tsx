"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import logo from "../../../public/fev logo white 3.png";

const customerSignupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

type CustomerSignupFormData = z.infer<typeof customerSignupSchema>;

export default function CustomerOnboardingPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomerSignupFormData>({
    resolver: zodResolver(customerSignupSchema),
  });

  const onSubmit = async (data: CustomerSignupFormData) => {
    setIsSubmitting(true);
    try {
      // TODO: Implement customer signup API call
      console.log("Customer signup data:", data);
      // Navigate to customer portal after successful signup
      router.push("/customers-portal");
    } catch (error) {
      console.error("Signup error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050A30] via-[#600FD7] to-[#9CD7FF] relative">
      {/* Logo */}
      <div className="absolute top-[29px] left-[20px]">
        <Image src={logo} alt="FEV Logo" width={212} height={62} />
      </div>

      {/* Form Container */}
      <div className="flex items-center justify-center min-h-screen px-4 pt-[91px] pb-16">
        <div className="bg-white border border-[#d9d9d9] rounded-[20px] shadow-[0px_11px_3px_0px_rgba(0,0,0,0.25)] w-full max-w-[528px] p-8 lg:p-[65px]">
          {/* Back Button */}
          <Link
            href="/onboarding"
            className="flex items-center gap-2 mb-6 lg:mb-8 text-[12px] lg:text-[14px] font-medium text-black hover:underline"
          >
            <ArrowLeft className="w-[10px] h-[19px]" />
            <span>Back</span>
          </Link>

          {/* Header */}
          <div className="mb-6 lg:mb-8">
            <h1 className="text-[24px] lg:text-[28px] font-bold text-black mb-1 lg:mb-2">
              Create Your Account
            </h1>
            <p className="text-[12px] lg:text-[14px] font-medium text-[#757575]">
              Sign up to discover and book amazing services
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 lg:space-y-6">
            {/* Name */}
            <div>
              <label className="block text-[12px] lg:text-[14px] font-medium mb-2 text-black">
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                {...register("name")}
                className={`w-full border rounded-xl px-4 py-3 text-[12px] lg:text-[13px] outline-none focus:border-[#600fd7] ${
                  errors.name ? "border-red-500" : "border-[#d9d9d9]"
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-[10px] lg:text-[12px] text-red-500">
                  {errors.name.message}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-[12px] lg:text-[14px] font-medium mb-2 text-black">
                Email Address
              </label>
              <input
                type="email"
                placeholder="example@email.com"
                {...register("email")}
                className={`w-full border rounded-xl px-4 py-3 text-[12px] lg:text-[13px] outline-none focus:border-[#600fd7] ${
                  errors.email ? "border-red-500" : "border-[#d9d9d9]"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-[10px] lg:text-[12px] text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="block text-[12px] lg:text-[14px] font-medium mb-2 text-black">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="+233 55 125 7856"
                {...register("phone")}
                className={`w-full border rounded-xl px-4 py-3 text-[12px] lg:text-[13px] outline-none focus:border-[#600fd7] ${
                  errors.phone ? "border-red-500" : "border-[#d9d9d9]"
                }`}
              />
              {errors.phone && (
                <p className="mt-1 text-[10px] lg:text-[12px] text-red-500">
                  {errors.phone.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-[12px] lg:text-[14px] font-medium mb-2 text-black">
                Password
              </label>
              <input
                type="password"
                placeholder="Enter your password"
                {...register("password")}
                className={`w-full border rounded-xl px-4 py-3 text-[12px] lg:text-[13px] outline-none focus:border-[#600fd7] ${
                  errors.password ? "border-red-500" : "border-[#d9d9d9]"
                }`}
              />
              {errors.password && (
                <p className="mt-1 text-[10px] lg:text-[12px] text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#600fd7] text-white py-2 rounded-xl font-medium text-[14px] lg:text-[16px] mb-4 hover:bg-[#4B0BAE] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          {/* Login Link */}
          <div className="text-center mt-4">
            <p className="text-[12px] lg:text-[14px] text-black">
              Already have an account?{" "}
              <Link href="/login" className="text-[#600fd7] font-medium hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

