'use client'

import React from 'react'
import {
  Search,
  Scale,
  MessageSquare,
  Compass,
  BadgeCheck,
  BookHeart
} from 'lucide-react'
import Image from 'next/image'

import illuA from '../../../public/illuA.png'
import illuB from '../../../public/illuB.png'

interface FlowStep {
  id: number
  icon: React.ReactNode
  title: string
  description: string
  side: 'left' | 'right'
}

const flowSteps: FlowStep[] = [
  {
    id: 1,
    icon: <Search className="w-12 h-12 text-blue-500" />,
    title: 'Create Your Vendor Profile',
    description:
      'Show off your brand. Add photos, packages, pricing, reviews, and a short story about what makes your service stand out.',
    side: 'left'
  },
  {
    id: 2,
    icon: <Scale className="w-12 h-12 text-blue-500" />,
    title: 'Submit For Verification',
    description:
      'Approved vendors earn a "FEV Verified" badge, helping clients trust and book confidently.',
    side: 'right'
  },
  {
    id: 3,
    icon: <BookHeart className="w-12 h-12 text-blue-500" />,
    title: 'Get Discovered By Event Planners',
    description:
      'Appear in category, location, and event type searches so the right clients easily find you.',
    side: 'left'
  },
  {
    id: 4,
    icon: <Compass className="w-12 h-12 text-blue-500" />,
    title: 'Receive Inquiries & Bookings',
    description:
      'Clients can message you directly, request quotes, or book through your listing with instant notifications.',
    side: 'right'
  },
  {
    id: 5,
    icon: <MessageSquare className="w-12 h-12 text-blue-500" />,
    title: 'Build Credibility Through Reviews',
    description:
      'Each successful event boosts your reputation with verified reviews and ranking badges.',
    side: 'left'
  },
  {
    id: 6,
    icon: <BadgeCheck className="w-12 h-12 text-blue-500" />,
    title: 'Manage Everything Seamlessly',
    description:
      'Track leads, manage bookings, update your portfolio, and grow your presence — all in one dashboard.',
    side: 'right'
  }
]

export default function HowFevWorksForVendors() {
  return (
    <section className="w-full bg-white py-16 px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto relative">
        {/* HEADER */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-[Euclid-Circular-B-Bold] mb-4">
            How FEV Works <br />
            For <span className="text-blue-500">Vendors</span>
          </h1>
        </div>

        {/* DESKTOP IMAGE ONLY */}
        <div className="hidden lg:flex justify-center">
          <Image
            src="/how-it-works.png"
            alt="How FEV works for vendors"
            width={1200}
            height={2000}
            priority
            className="object-contain"
          />
        </div>

        {/* MOBILE FLOW STEPS */}
        <div className="space-y-8 relative z-10 lg:hidden">
          {flowSteps.map((step) => (
            <div
              key={step.id}
              className="flex flex-col items-center text-center gap-6"
            >
              <div>{step.icon}</div>

              <h3 className="text-2xl font-bold text-gray-900">
                {step.title}
              </h3>

              <p className="text-gray-700 leading-relaxed max-w-md">
                {step.description}
              </p>

              {step.id === 1 && (
                <Image
                  src={illuA}
                  alt="Create vendor profile"
                  width={360}
                  height={360}
                  className="object-contain"
                />
              )}

              {step.id === 4 && (
                <Image
                  src={illuB}
                  alt="Receive bookings"
                  width={360}
                  height={360}
                  className="object-contain"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
