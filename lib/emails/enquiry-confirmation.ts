import { Resend } from 'resend'

export async function sendEnquiryConfirmation(name: string, email: string, type: string) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  const typeLabel = type === 'admissions' ? 'admissions' : type === 'alumni' ? 'alumni' : 'general'
  await resend.emails.send({
    from: 'Sierra Leone Grammar School <no-reply@slgs.edu.sl>',
    to: email,
    subject: 'We received your enquiry — Sierra Leone Grammar School',
    html: `
      <div style="font-family:'DM Sans',sans-serif;max-width:560px;margin:0 auto;padding:32px 24px;background:#ffffff;">
        <div style="border-bottom:3px solid #7f08a0;padding-bottom:16px;margin-bottom:24px;">
          <h1 style="font-family:Georgia,serif;color:#7f08a0;font-size:24px;margin:0;">
            Sierra Leone Grammar School
          </h1>
        </div>
        <h2 style="color:#1a0a24;font-size:20px;">Thank you, ${name}!</h2>
        <p style="color:#4a2d62;line-height:1.6;">
          We have received your <strong>${typeLabel}</strong> enquiry and a member of our team
          will get back to you within <strong>2–3 working days</strong>.
        </p>
        <p style="color:#4a2d62;line-height:1.6;">
          If your matter is urgent, please call us directly or visit the school during office hours.
        </p>
        <hr style="border:none;border-top:1px solid #ecdff5;margin:24px 0;"/>
        <p style="color:#7a5990;font-size:13px;line-height:1.6;">
          <strong style="color:#1a0a24;">Sierra Leone Grammar School</strong><br/>
          Freetown, Sierra Leone<br/>
          <a href="https://slgs.edu.sl" style="color:#7f08a0;">slgs.edu.sl</a>
        </p>
      </div>
    `,
  })
}
