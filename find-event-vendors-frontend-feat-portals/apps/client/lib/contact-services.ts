import { strapi } from "./strapi";

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}

export async function submitContactForm(data: ContactFormData): Promise<{ success: boolean; message: string }> {
  try {
    const { name, email, phone, subject, message } = data;

    // Validate required fields
    if (!name || !email || !message) {
      return { success: false, message: 'Name, email, and message are required' };
    }

    // Store in Strapi
    await strapi.post("/messages", {
      data: {
        name,
        email,
        phoneNumber: phone,
        subject,
        message,
      },
    });

    return { success: true, message: 'Contact form submitted successfully' };
  } catch (error: unknown) {
    console.error('Contact form error:', error);
    return { success: false, message: 'Failed to process contact form submission' };
  }
}
