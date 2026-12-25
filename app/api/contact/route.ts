import { NextResponse } from 'next/server'

interface ContactPayload {
  name?: string
  email?: string
  service?: string
  subject?: string
  message?: string
  website?: string // honeypot
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(request: Request) {
  let payload: ContactPayload

  try {
    payload = (await request.json()) as ContactPayload
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid request body.' },
      { status: 400 }
    )
  }

  // Silently accept bot submissions that fill the hidden honeypot field
  if (payload.website && payload.website.trim().length > 0) {
    return NextResponse.json({ ok: true })
  }

  const name = payload.name?.trim() ?? ''
  const email = payload.email?.trim() ?? ''
  const service = payload.service?.trim() ?? ''
  const subject = payload.subject?.trim() ?? ''
  const message = payload.message?.trim() ?? ''

  const fieldErrors: Record<string, string> = {}
  if (!name) fieldErrors.name = 'Your name is required.'
  if (!email) {
    fieldErrors.email = 'Your email address is required.'
  } else if (!EMAIL_PATTERN.test(email)) {
    fieldErrors.email = 'Please enter a valid email address.'
  }
  if (!subject) fieldErrors.subject = 'A subject is required.'
  if (message.length < 10) {
    fieldErrors.message = 'Please share at least 10 characters about your project.'
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: 'Please check the highlighted fields.', fieldErrors },
      { status: 400 }
    )
  }

  const resendApiKey = process.env.RESEND_API_KEY
  const contactToEmail = process.env.CONTACT_TO_EMAIL
  const contactFromEmail =
    process.env.CONTACT_FROM_EMAIL ?? 'Portfolio Enquiry <onboarding@resend.dev>'

  if (!resendApiKey || !contactToEmail) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error:
          'Direct email delivery is not configured yet. Please send your pre-filled message using email or WhatsApp below.',
      },
      { status: 503 }
    )
  }

  const composedText = [
    `Name: ${name}`,
    `Email: ${email}`,
    service ? `Service: ${service}` : null,
    `Subject: ${subject}`,
    '',
    message,
  ]
    .filter(Boolean)
    .join('\n')

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: contactFromEmail,
        to: [contactToEmail],
        reply_to: email,
        subject: `[Portfolio] ${subject}`,
        text: composedText,
      }),
    })

    if (!response.ok) {
      return NextResponse.json(
        {
          ok: false,
          configured: true,
          error:
            'Your message could not be sent right now. Please try email or WhatsApp below.',
        },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        error:
          'Network error while sending your message. Please try email or WhatsApp below.',
      },
      { status: 502 }
    )
  }
}
