'use client'

import Image from 'next/image'
import { useState } from 'react'

export default function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsSubmitting(true)
    setErrorMessage('')

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok) {
        setSubmitted(true)
        setEmail('')
        setTimeout(() => setSubmitted(false), 5000)
      } else {
        setErrorMessage(data.error || 'Failed to subscribe. Please try again.')
      }
    } catch (error) {
      setErrorMessage('An error occurred. Please try again.')
      console.error('Newsletter subscription error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="w-full py-8 bg-white">
      <div className="max-w-4xl mx-auto px-4">

        <div className="flex justify-center">
          <Image 
            src="/man.png"
            alt="Newsletter signup"
            width={800}
            height={600}
            className="w-full max-w-xs sm:max-w-sm md:max-w-md h-auto"
          />
        </div>

        <div className="bg-gradient-to-r from-[#600FD7] to-[#9CD7FF] rounded-2xl p-6 sm:p-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Sign Up For Our Newsletter
          </h2>
          
          <p className="text-white mb-6 text-sm sm:text-base">
            Join our community of planners and vendors for exclusive updates, event inspiration, and platform news.
          </p>
          
          <form 
            onSubmit={handleSubmit} 
            className="flex flex-col sm:flex-row max-w-md mx-auto gap-3 bg-white p-2 rounded-xl shadow-sm border border-gray-200"
          >
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-4 py-2 bg-transparent text-black placeholder-gray-500 focus:outline-none"
            />

            <button 
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 bg-gray-900 text-white font-semibold rounded-lg hover:bg-[#600fd7] hover:text-white hover:border-[#9CD7FF] active:scale-[0.98] transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Subscribing...' : 'Subscribe'}
            </button>
          </form>

          {submitted && (
            <p className="text-sm mt-4 text-green-600 font-semibold">
              ✓ Thank you for subscribing!
            </p>
          )}
          {errorMessage && (
            <p className="text-sm mt-4 text-red-600">
              {errorMessage}
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
