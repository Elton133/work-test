"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "../../../public/fev logo white 3.png";
import successImage from "../../../public/sucess.png";

export default function OnboardingSuccessPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050A30] via-[#600FD7] to-[#9CD7FF] relative">
      {/* Logo */}
      <div className="absolute top-[29px] left-[20px]">
        <Image src={logo} alt="FEV Logo" width={212} height={62} />
      </div>

      {/* Success Card */}
      <div className="flex items-center justify-center min-h-screen px-4 pt-[91px] pb-8">
        <div className="bg-white rounded-[20px] w-full max-w-[496px] shadow-[0px_5px_0.6px_0px_rgba(0,0,0,0.25)] relative">
          <div className="p-12">
            {/* Success Image */}
            <div className="flex justify-center mb-8">
              <div className="w-[159px] h-[149px] relative">
                <Image 
                  src={successImage} 
                  alt="Success" 
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* Success Message */}
            <div className="space-y-[14px] mb-8 text-center">
              <h1 className="text-[26px] font-semibold text-black leading-normal">
                Profile Submitted Successfully!
              </h1>
              <p className="text-[16px] font-normal text-black leading-[24px] max-w-[389px] mx-auto">
                Thank you for signing up! Our team will review your profile within 24-48 hours and you&apos;ll receive an email notification once approved.
              </p>
            </div>

            {/* What Happens Next */}
            <div className="text-left mb-8 relative pl-[43px]">
              <div className="flex items-center gap-4 mb-4">
                <svg className="w-6 h-6 text-black shrink-0" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                <h2 className="text-[16px] font-semibold text-black">
                  What happens next?
                </h2>
              </div>
              <div className="space-y-3 text-[13px] font-normal text-black leading-[25px] ml-[31px]">
                <div className="flex items-start gap-4 relative">
                  <span className="absolute left-[-31px] top-0 text-[13px] font-medium leading-[25px] text-black w-[7px] text-center">1</span>
                  <p className="mb-0">Our team reviews your business information</p>
                </div>
                <div className="flex items-start gap-4 relative">
                  <span className="absolute left-[-31px] top-0 text-[13px] font-medium leading-[25px] text-black w-[7px] text-center">2</span>
                  <p className="mb-0">We verify your contact details</p>
                </div>
                <div className="flex items-start gap-4 relative">
                  <span className="absolute left-[-31px] top-0 text-[13px] font-medium leading-[25px] text-black w-[7px] text-center">3</span>
                  <p className="mb-0">You receive approval email (usually within 24-48 hours)</p>
                </div>
                <div className="flex items-start gap-4 relative">
                  <span className="absolute left-[-31px] top-0 text-[13px] font-medium leading-[25px] text-black w-[7px] text-center">4</span>
                  <p className="mb-0">Your profile goes live and customers can find you!</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Support */}
          <div className="text-center pb-6">
            <p className="text-[12px] font-normal text-black leading-[35px]">
              Questions?{" "}
              <Link href="/contact-us" className="text-black hover:underline">
                Contact Support
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}



