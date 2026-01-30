'use server'

import { submitContactForm, type ContactFormData } from '../../lib/contact-services'

export async function submitContactFormAction(data: ContactFormData) {
  return await submitContactForm(data)
}
