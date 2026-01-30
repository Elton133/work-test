import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { subscribeToNewsletter } from '../../../lib/newsletter-services'

const BREVO_API_KEY = process.env.BREVO_API_KEY

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email } = body

    // 1. Add to Brevo contacts list (optional)
    if (BREVO_API_KEY) {
      const brevoResponse = await fetch('https://api.brevo.com/v3/contacts', {
        method: 'POST',
        headers: {
          'api-key': BREVO_API_KEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email,
          listIds: [2], 
          updateEnabled: true, 
        }),
      })

      // If contact already exists, Brevo returns 400 with duplicate message - this is OK
      if (!brevoResponse.ok) {
        const brevoError = await brevoResponse.json()
        
        // Check if error is due to duplicate contact
        if (brevoError.code !== 'duplicate_parameter') {
          console.error('Brevo error:', brevoError)
          // Continue anyway to save in Strapi
        }
      }
    }

    // 2. Store in Strapi using service
    const result = await subscribeToNewsletter(email)

    if (!result.success) {
      return NextResponse.json(
        { error: result.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { success: true, message: result.message },
      { status: 200 }
    )
  } catch (error) {
    console.error('Newsletter subscription error:', error)
    return NextResponse.json(
      { error: 'Failed to process newsletter subscription' },
      { status: 500 }
    )
  }
}
