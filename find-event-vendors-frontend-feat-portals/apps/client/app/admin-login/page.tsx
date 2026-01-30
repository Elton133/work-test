"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock } from "lucide-react";
import logo from "../../public/fev logo white 3.png";

export default function AdminLoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("admin@fev.com");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement login logic
    router.push("/admin-portal");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050A30] via-[#600FD7] to-[#9CD7FF] relative">
      {/* Logo */}
      <div className="absolute top-[29px] left-[20px]">
        <Image src={logo} alt="FEV Logo" width={212} height={62} />
      </div>

      {/* Form Container */}
      <div className="flex items-center justify-center min-h-screen px-4 pt-[57px] pb-16">
        <div className="bg-white border border-[#d9d9d9] rounded-[20px] shadow-[0px_11px_3px_0px_rgba(0,0,0,0.25)] w-full max-w-[528px] p-[65px] pt-[78px] pb-[58px]">
          {/* Header */}
          <div className="mb-10 flex flex-col items-center">
            <div className="w-[78px] h-[78px] mb-[22px] flex items-center justify-center">
              <svg
                width="78"
                height="78"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-gray-400"
              >
                <path
                  d="M12 1L3 5V11C3 16.55 6.84 21.74 12 23C17.16 21.74 21 16.55 21 11V5L12 1ZM12 7C13.4 7 14.8 8.6 14.8 10V11H16C16.55 11 17 11.45 17 12C17 12.55 16.55 13 16 13H14.8V14C14.8 15.4 13.2 16.8 11.8 16.8C10.4 16.8 8.8 15.4 8.8 14V13H8C7.45 13 7 12.55 7 12C7 11.45 7.45 11 8 11H8.8V10C8.8 8.6 10.4 7 11.8 7H12Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <h1 className="text-[28px] font-bold text-black mb-2 text-center">
              Admin Portal
            </h1>
            <p className="text-[14px] font-medium text-[#757575] text-center">
              Sign in to your account
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[14px] font-medium mb-2 text-black">
                Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@fev.com"
                className="w-full border border-[#d9d9d9] rounded-xl px-4 py-3 text-[12px] outline-none focus:border-[#600fd7] bg-white"
              />
            </div>

            <div>
              <label className="block text-[14px] font-medium mb-2 text-black">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder=" "
                  className="w-full border border-[#d9d9d9] rounded-xl px-4 py-3 pr-10 text-[12px] outline-none focus:border-[#600fd7] bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-[12px]">
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="remember"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 border border-[#1e1e1e] rounded"
                />
                <label htmlFor="remember" className="text-black cursor-pointer">
                  Remember Me
                </label>
              </div>
              <Link href="/forgot-password" className="text-black underline">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="w-full bg-[#600fd7] text-white py-2 rounded-xl font-medium text-[16px] hover:opacity-90 transition"
            >
              Login
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <p className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center text-white text-[12px] pb-8">
        Access restricted to authorized personnel only
        <br />
        © 2025 Find Event Vendors. All rights reserved.
      </p>
    </div>
  );
}

