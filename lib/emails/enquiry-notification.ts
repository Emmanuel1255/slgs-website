import { Resend } from 'resend'

interface EnquiryData {
  name: string
  email: string
  phone?: string
  subject?: string
  message: string
  type: string
}

export async function sendEnquiryNotification(data: EnquiryData) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  const recipient =
    data.type === 'admissions'
      ? process.env.ADMISSIONS_EMAIL!
      : process.env.ADMIN_EMAIL!

  await resend.emails.send({
    from: 'SLGS Website <no-reply@slgs.edu.sl>',
    to: recipient,
    subject: `New ${data.type} enquiry from ${data.name}`,
    html: `
      <div style="font-family:'DM Sans',sans-serif;max-width:560px;margin:0 auto;padding:32px 24px;background:#ffffff;">
        <div style="background:#7f08a0;padding:16px 24px;border-radius:8px;margin-bottom:24px;">
          <h2 style="color:#ffffff;margin:0;font-size:18px;">New Enquiry — ${data.type}</h2>
        </div>
        <table style="width:100%;border-collapse:collapse;">
          <tr><td style="padding:8px 0;color:#7a5990;font-size:13px;width:120px;">Name</td><td style="padding:8px 0;color:#1a0a24;font-weight:600;">${data.name}</td></tr>
          <tr><td style="padding:8px 0;color:#7a5990;font-size:13px;">Email</td><td style="padding:8px 0;"><a href="mailto:${data.email}" style="color:#7f08a0;">${data.email}</a></td></tr>
          ${data.phone ? `<tr><td style="padding:8px 0;color:#7a5990;font-size:13px;">Phone</td><td style="padding:8px 0;color:#1a0a24;">${data.phone}</td></tr>` : ''}
          ${data.subject ? `<tr><td style="padding:8px 0;color:#7a5990;font-size:13px;">Subject</td><td style="padding:8px 0;color:#1a0a24;">${data.subject}</td></tr>` : ''}
          <tr><td style="padding:8px 0;color:#7a5990;font-size:13px;">Type</td><td style="padding:8px 0;color:#1a0a24;">${data.type}</td></tr>
        </table>
        <hr style="border:none;border-top:1px solid #ecdff5;margin:16px 0;"/>
        <p style="color:#7a5990;font-size:13px;margin-bottom:4px;">Message:</p>
        <div style="background:#f9f4fc;padding:16px;border-radius:8px;color:#1a0a24;line-height:1.6;font-size:14px;">
          ${data.message.replace(/\n/g, '<br/>')}
        </div>
        <p style="color:#a888bf;font-size:12px;margin-top:24px;">
          Reply directly to this email or log in to the
          <a href="${process.env.NEXT_PUBLIC_DIRECTUS_URL}" style="color:#7f08a0;">Directus admin panel</a>
          to manage this enquiry.
        </p>
      </div>
    `,
  })
}
