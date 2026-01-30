import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { submitContactForm } from '../../../lib/contact-services'

const BREVO_API_KEY = process.env.BREVO_API_KEY

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, email, phone, subject, message } = body

    // 1. Store in Strapi using service
    const result = await submitContactForm({ name, email, phone, subject, message })

    if (!result.success) {
      return NextResponse.json(
        { error: result.message },
        { status: 400 }
      )
    }

    // 2. Send email notification via Brevo (optional)
    if (BREVO_API_KEY) {
      const brevoResponse = await fetch('https://api.brevo.com/v3/smtp/email', {
        method: 'POST',
        headers: {
          'api-key': BREVO_API_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sender: {
            name: 'FindEventVendor',
            email: 'fev@touchstacktechnologies.com', 
          },
          to: [
            {
              email: 'fev@touchstacktechnologies.com', 
              name: 'Admin',
            },
          ],
          subject: `New Contact Form Submission: ${subject || 'No Subject'}`,
          htmlContent: `
            <h2>New Contact Form Submission</h2>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
            <p><strong>Subject:</strong> ${subject || 'Not provided'}</p>
            <p><strong>Message:</strong></p>
            <p>${message.replace(/\n/g, '<br>')}</p>
          `,
        }),
      })

      if (!brevoResponse.ok) {
        const brevoError = await brevoResponse.json()
        console.error('Brevo error:', brevoError)
        // Don't fail the request if email fails, data is still saved
      }
    }

    return NextResponse.json(
      { success: true, message: result.message },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact form error:', error)
    return NextResponse.json(
      { error: 'Failed to process contact form submission' },
      { status: 500 }
    )
  }
}
