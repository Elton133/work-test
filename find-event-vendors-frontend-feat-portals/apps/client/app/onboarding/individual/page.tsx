"use client";

import { useState } from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import {
  individualStep1Schema,
  individualStep2Schema,
  type IndividualStep1FormData,
  type IndividualStep2FormData,
} from "../../../lib/schemas/vendor-schemas";
import logo from "../../../public/fev logo white 3.png";

export default function IndividualOnboardingPage() {
  const [step, setStep] = useState(1);
  const router = useRouter();

  const step1Form = useForm<IndividualStep1FormData>({
    resolver: zodResolver(individualStep1Schema),
  });

  const step2Form = useForm<IndividualStep2FormData>({
    resolver: zodResolver(individualStep2Schema),
  });

  const onStep1Submit = async (data: IndividualStep1FormData) => {
    console.log("Step 1 data:", data);
    setStep(2);
  };

  const onStep2Submit = async (data: IndividualStep2FormData) => {
    console.log("Step 2 data:", data);
    // Combine step 1 and step 2 data
    const step1Data = step1Form.getValues();
    const allData = { ...step1Data, ...data };
    console.log("Complete form data:", allData);
    // Handle form submission
      router.push("/onboarding/success");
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
      <div className="flex items-center justify-center min-h-screen px-4 pt-[96px] pb-10">
        <div className="bg-white rounded-[20px] w-full max-w-[868px] p-6 sm:p-8 md:p-10 lg:p-14">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-bold text-black">
                Vendor Registration
              </h2>
            </div>
            <p className="text-[14px] sm:text-[16px] md:text-[18px] text-black mb-4">
              Step {step} out of 2
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2 max-w-[452px]">
              <div 
                className="bg-[#600fd7] h-2 rounded-full transition-all"
                style={{ width: `${(step / 2) * 100}%` }}
              />
            </div>
          </div>

          {step === 1 && (
            <form onSubmit={step1Form.handleSubmit(onStep1Submit)} className="space-y-6">
              <div>
                <h3 className="text-[20px] sm:text-[22px] md:text-[24px] font-bold text-black mb-2">
                  Create Your Vendor Profile
                </h3>
                <p className="text-[14px] sm:text-[15px] md:text-[16px] text-black">
                  Let&apos;s get you started
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[13px] sm:text-[14px] font-medium mb-2 text-black">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    {...step1Form.register("fullName")}
                    className={`w-full border rounded-xl px-4 py-3 text-[13px] sm:text-[14px] outline-none focus:border-[#600fd7] ${
                      step1Form.formState.errors.fullName ? "border-red-500" : "border-[#d9d9d9]"
                    }`}
                    placeholder="Enter your full name"
                  />
                  {step1Form.formState.errors.fullName && (
                    <p className="mt-1 text-[11px] sm:text-[12px] text-red-500">
                      {step1Form.formState.errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[13px] sm:text-[14px] font-medium mb-2 text-black">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    {...step1Form.register("email")}
                    className={`w-full border rounded-xl px-4 py-3 text-[13px] sm:text-[14px] outline-none focus:border-[#600fd7] ${
                      step1Form.formState.errors.email ? "border-red-500" : "border-[#d9d9d9]"
                    }`}
                    placeholder="Enter your email"
                  />
                  {step1Form.formState.errors.email && (
                    <p className="mt-1 text-[11px] sm:text-[12px] text-red-500">
                      {step1Form.formState.errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[13px] sm:text-[14px] font-medium mb-2 text-black">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    {...step1Form.register("phone")}
                    className={`w-full border rounded-xl px-4 py-3 text-[13px] sm:text-[14px] outline-none focus:border-[#600fd7] ${
                      step1Form.formState.errors.phone ? "border-red-500" : "border-[#d9d9d9]"
                    }`}
                    placeholder="+233 55 123 4567"
                  />
                  {step1Form.formState.errors.phone && (
                    <p className="mt-1 text-[11px] sm:text-[12px] text-red-500">
                      {step1Form.formState.errors.phone.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[13px] sm:text-[14px] font-medium mb-2 text-black">
                    Password *
                  </label>
                  <input
                    type="password"
                    {...step1Form.register("password")}
                    className={`w-full border rounded-xl px-4 py-3 text-[13px] sm:text-[14px] outline-none focus:border-[#600fd7] ${
                      step1Form.formState.errors.password ? "border-red-500" : "border-[#d9d9d9]"
                    }`}
                    placeholder="Enter your password"
                  />
                  {step1Form.formState.errors.password && (
                    <p className="mt-1 text-[11px] sm:text-[12px] text-red-500">
                      {step1Form.formState.errors.password.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[13px] sm:text-[14px] font-medium mb-2 text-black">
                    Confirm Password *
                  </label>
                  <input
                    type="password"
                    {...step1Form.register("confirmPassword")}
                    className={`w-full border rounded-xl px-4 py-3 text-[13px] sm:text-[14px] outline-none focus:border-[#600fd7] ${
                      step1Form.formState.errors.confirmPassword
                        ? "border-red-500"
                        : "border-[#d9d9d9]"
                    }`}
                    placeholder="Confirm your password"
                  />
                  {step1Form.formState.errors.confirmPassword && (
                    <p className="mt-1 text-[11px] sm:text-[12px] text-red-500">
                      {step1Form.formState.errors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[13px] sm:text-[14px] font-medium mb-2 text-black">
                    Upload Business Certificate or National ID *
                  </label>
                  <div className="border-2 border-dashed border-[#d9d9d9] rounded-xl p-8 text-center">
                    <input
                      type="file"
                      {...step1Form.register("document", {
                        onChange: (e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            step1Form.setValue("document", file, { shouldValidate: true });
                          }
                        },
                      })}
                      className="hidden"
                      id="document-upload"
                      accept=".pdf,.jpg,.jpeg,.png"
                    />
                    <label htmlFor="document-upload" className="cursor-pointer">
                      <p className="text-[13px] sm:text-[14px] text-black mb-2">
                        Click to upload or drag and drop
                      </p>
                      <p className="text-[11px] sm:text-[12px] text-gray-500">
                        PDF, JPG, PNG (max 5MB)
                      </p>
                    </label>
                  </div>
                  {step1Form.formState.errors.document && (
                    <p className="mt-1 text-[11px] sm:text-[12px] text-red-500">
                      {typeof step1Form.formState.errors.document === 'object' && 'message' in step1Form.formState.errors.document
                        ? String(step1Form.formState.errors.document.message)
                        : 'Please upload a valid document'}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={step1Form.formState.isSubmitting}
                  className="bg-[#600fd7] text-white px-6 py-2 rounded-xl text-[14px] sm:text-[15px] font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {step1Form.formState.isSubmitting ? "Processing..." : "Next"}
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={step2Form.handleSubmit(onStep2Submit)} className="space-y-6">
              <div>
                <h3 className="text-[20px] sm:text-[22px] md:text-[24px] font-bold text-black mb-2">
                  Tell Us About Your Business
                </h3>
                <p className="text-[14px] sm:text-[15px] md:text-[16px] text-black">
                  Help customers understand what you offer
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-[13px] sm:text-[14px] font-medium mb-2 text-black">
                    Business Name *
                  </label>
                  <input
                    type="text"
                    {...step2Form.register("businessName")}
                    className={`w-full border rounded-xl px-4 py-3 text-[13px] sm:text-[14px] outline-none focus:border-[#600fd7] ${
                      step2Form.formState.errors.businessName ? "border-red-500" : "border-[#d9d9d9]"
                    }`}
                    placeholder="Enter your business name"
                  />
                  {step2Form.formState.errors.businessName && (
                    <p className="mt-1 text-[11px] sm:text-[12px] text-red-500">
                      {step2Form.formState.errors.businessName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[13px] sm:text-[14px] font-medium mb-2 text-black">
                    Business Description *
                  </label>
                  <textarea
                    {...step2Form.register("businessDescription")}
                    rows={4}
                    className={`w-full border rounded-xl px-4 py-3 text-[13px] sm:text-[14px] outline-none focus:border-[#600fd7] ${
                      step2Form.formState.errors.businessDescription
                        ? "border-red-500"
                        : "border-[#d9d9d9]"
                    }`}
                    placeholder="Describe your business and services"
                  />
                  {step2Form.formState.errors.businessDescription && (
                    <p className="mt-1 text-[11px] sm:text-[12px] text-red-500">
                      {step2Form.formState.errors.businessDescription.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-[13px] sm:text-[14px] font-medium mb-2 text-black">
                    Category *
                  </label>
                  <select
                    {...step2Form.register("category")}
                    className={`w-full border rounded-xl px-4 py-3 text-[13px] sm:text-[14px] outline-none focus:border-[#600fd7] ${
                      step2Form.formState.errors.category ? "border-red-500" : "border-[#d9d9d9]"
                    }`}
                  >
                    <option value="">Select a category</option>
                    <option value="Catering">Catering</option>
                    <option value="Photography">Photography</option>
                    <option value="DJ">DJ</option>
                    <option value="Decorations">Decorations</option>
                    <option value="Venue">Venue</option>
                  </select>
                  {step2Form.formState.errors.category && (
                    <p className="mt-1 text-[11px] sm:text-[12px] text-red-500">
                      {step2Form.formState.errors.category.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-[13px] sm:text-[14px] text-[#600fd7] hover:underline"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={step2Form.formState.isSubmitting}
                  className="bg-[#600fd7] text-white px-6 py-2 rounded-xl text-[14px] sm:text-[15px] font-medium hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {step2Form.formState.isSubmitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}



