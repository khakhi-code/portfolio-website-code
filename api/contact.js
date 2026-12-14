/* Vercel serverless function — sends contact enquiries via Resend. */
const escapeHtml = (value = '') =>
  String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json')

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed' })
  }

  const { name, email, subject, message } = req.body || {}

  if (!name || !email || !message || String(name).trim().length < 2 || String(message).trim().length < 10) {
    return res.status(400).json({ ok: false, error: 'Please complete all fields.' })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(email).trim())) {
    return res.status(400).json({ ok: false, error: 'Please enter a valid email address.' })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    return res.status(500).json({
      ok: false,
      error: 'Email service is not configured. Please add RESEND_API_KEY in Vercel.',
    })
  }

  const to = process.env.CONTACT_TO_EMAIL || 'haseeb6050589@gmail.com'
  const from = process.env.CONTACT_FROM_EMAIL || 'CodeNest <onboarding@resend.dev>'

  const payload = JSON.stringify({
    from,
    to: [to],
    reply_to: String(email).trim(),
    subject: `New CodeNest enquiry — ${escapeHtml(subject || 'Website project')}`,
    html: `
      <div style="font-family:Arial,sans-serif;line-height:1.6;color:#222">
        <h2 style="margin:0 0 16px">New enquiry from your portfolio</h2>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Project type:</strong> ${escapeHtml(subject || 'Not specified')}</p>
        <p><strong>Message:</strong><br />${escapeHtml(message).replace(/\n/g, '<br />')}</p>
        <hr style="margin-top:24px;border:none;border-top:1px solid #eee" />
        <p style="font-size:12px;color:#777">Sent from the CodeNest contact form.</p>
      </div>
    `,
  })

  try {
    let response = null
    let lastError = null
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
          },
          body: payload,
          signal: AbortSignal.timeout(20000),
        })
        break
      } catch (error) {
        lastError = error
        if (attempt < 2) {
          await new Promise((resolve) => setTimeout(resolve, 1200 * (attempt + 1)))
        }
      }
    }
    if (!response) throw lastError || new Error('Mail service did not respond')

    const data = await response.json()
    if (!response.ok) {
      return res.status(502).json({ ok: false, error: data?.message || 'Could not send your message.' })
    }
    return res.status(200).json({ ok: true, id: data.id })
  } catch (error) {
    return res.status(500).json({ ok: false, error: error?.message || 'Something went wrong.' })
  }
}
