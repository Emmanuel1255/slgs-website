import { createEnquiry } from '@/lib/directus-write'
import { sendEnquiryConfirmation } from '@/lib/emails/enquiry-confirmation'
import { sendEnquiryNotification } from '@/lib/emails/enquiry-notification'

export async function POST(req: Request) {
  try {
    const { name, email, phone, subject, message, type } = await req.json()

    if (!name || !email || !message) {
      return Response.json({ error: 'Name, email, and message are required.' }, { status: 400 })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return Response.json({ error: 'Invalid email address.' }, { status: 400 })
    }

    await createEnquiry({ name, email, phone, subject, message, type: type ?? 'general' })

    await Promise.all([
      sendEnquiryConfirmation(name, email, type ?? 'general'),
      sendEnquiryNotification({ name, email, phone, subject, message, type: type ?? 'general' }),
    ])

    return Response.json({ success: true })
  } catch (err) {
    console.error('[contact]', err)
    return Response.json({ error: 'Something went wrong. Please try again.' }, { status: 500 })
  }
}
