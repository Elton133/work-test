"use client"

import type React from "react"
import { useState } from "react"
import { submitContactFormAction } from "../../../actions/contact"


const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    subject: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")
  const [messageType, setMessageType] = useState<"success" | "error">("success")

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage("")

    try {
      const result = await submitContactFormAction(formData)

      if (result.success) {
        setMessageType("success")
        setSubmitMessage(result.message || "Thank you for your message! We will get back to you soon.")
        setFormData({ name: "", email: "", phone: "", message: "" , subject: ""})
      } else {
        setMessageType("error")
        setSubmitMessage(result.message || "There was an error sending your message. Please try again.")
      }
    } catch (error) {
      setMessageType("error")
      setSubmitMessage("There was an error sending your message. Please try again.")
      console.error("Contact form error:", error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-card rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
      <p className="text-center text-sm text-muted-foreground mb-4">
      Fill out the form below and we’ll get back to you promptly. For vendor inquiries, partnership opportunities, or press, please include relevant details.
      </p>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium mb-2">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Your name"
            required
            className="w-full px-4 py-3 bg-[#F3F1FFC4] rounded-lg"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium mb-2">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your.email@example.com"
            required
            className="w-full px-4 py-3 bg-[#F3F1FFC4] rounded-lg"
          />
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium mb-2">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="(233) 55 123 4567"
            className="w-full px-4 py-3 bg-[#F3F1FFC4] rounded-lg"
          />
        </div>
        <div>
          <label htmlFor="subject" className="block text-sm font-medium mb-2">
            Subject
          </label>
          <input
            type="text"
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            placeholder="Subject of your message"
            className="w-full px-4 py-3 bg-[#F3F1FFC4] rounded-lg"
          />
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium mb-2">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us how we can help you..."
            rows={5}
            required
            className="w-full px-4 py-3  rounded-lg bg-[#F3F1FFC4] "
          />
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-[#600FD7] hover:bg-[#4B0BAE] text-white font-semibold py-3 rounded-lg transition-colors"
        >
          {isSubmitting ? "Sending..." : "Submit"}
        </button>

        {submitMessage && (
          <p className={`text-center text-sm ${messageType === "success" ? "text-green-600" : "text-red-600"}`}>
            {submitMessage}
          </p>
        )}
      </form>
    </div>
  )
}

export default ContactForm
