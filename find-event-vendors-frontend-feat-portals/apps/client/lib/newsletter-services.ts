import { strapi } from "./strapi";

export interface NewsletterSubscription {
  email: string;
}

export async function subscribeToNewsletter(email: string): Promise<{ success: boolean; message: string }> {
  try {
    // Validate email
    if (!email) {
      return { success: false, message: 'Email is required' };
    }

    // Email validation regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return { success: false, message: 'Invalid email format' };
    }

    // Store in Strapi
    await strapi.post("/subscribers", {
      data: {
        email,
      },
    });

    return { success: true, message: 'Successfully subscribed to newsletter' };
  } catch (error: unknown) {
    console.error('Newsletter subscription error:', error);

    // Attempt to detect duplicate email errors safely
    const errObj = typeof error === 'object' && error !== null
      ? (error as { response?: { data?: { error?: { message?: unknown } }; status?: number } })
      : {};
    const message = errObj.response?.data?.error?.message;
    const isDuplicate = (typeof message === 'string' && message.toLowerCase().includes('unique'))
      || errObj.response?.status === 400;

    if (isDuplicate) {
      return { success: true, message: 'Already subscribed to newsletter' };
    }

    return { success: false, message: 'Failed to process newsletter subscription' };
  }
}
