"use client";
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative h-[85vh] flex items-center justify-center text-center flex-col">
      
      <Image
        src="/female-customer-places-items-counter 2.png"
        alt="find event vendor background"
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0  backdrop-blur-[3px]"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 text-white"
      >
        <h1 className="text-3xl md:text-7xl mb-4 font-[Euclid-Circular-B-Bold]">
          Find The Perfect <br /><p className="text-[#9CD7FF]">Event Vendors For Your Event</p> 
        </h1>

        <p className="text-md md:text-xl mb-6">
        Discover, compare and book verified event vendors in Ghana - all in one seamless platform
        </p>

        <div className='flex gap-5 items-center justify-center'>
          <Link href="/vendors" className="px-6 py-3 bg-[#050A30] rounded-2xl text-white transition hover:bg-[#8A3AFF] hover:cursor-pointer border border-[#050A30] hover:border-[#F1F1F1]">
            Find Vendors
          </Link>

          <Link href="/onboarding/vendor" className="px-6 py-3 backdrop-blur-sm rounded-2xl border text-white hover:bg-white hover:text-[#050A30] hover:border-white hover:cursor-pointer transition">
            Join As Vendor
          </Link>
        </div>
      </motion.div>

      {/* Bottom text */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex gap-10">
        <span className="flex items-center bg-linear-to-r from-[#9CD7FF] to-[#FFFFFF] bg-clip-text text-transparent">
          <Check size={16} />
          1000+ Verified Vendors
        </span>

        <span className="flex items-center bg-linear-to-r from-[#9CD7FF] to-[#FFFFFF] bg-clip-text text-transparent">
          <Check size={16} />
          1000+ Authentic Reviews
        </span>

        <span className="flex items-center bg-linear-to-r from-[#9CD7FF] to-[#FFFFFF] bg-clip-text text-transparent">
          <Check size={16} />
          100% Free to Search & Book
        </span>
      </div>
    </section>
  );
}
