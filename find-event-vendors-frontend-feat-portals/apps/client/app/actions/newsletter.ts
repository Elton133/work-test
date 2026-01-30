'use server'

import { subscribeToNewsletter } from '../../lib/newsletter-services'

export async function subscribeNewsletterAction(email: string) {
  return await subscribeToNewsletter(email)
}
