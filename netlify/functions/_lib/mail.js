/**
 * Outgoing mail over SMTP (same setup as the Diplomski app). Without SMTP_HOST,
 * SMTP_USER and SMTP_PASS nothing is sent and the admin panel says so.
 */
import nodemailer from 'nodemailer'

const env = (k) => process.env[k] || ''

export const mailConfigured = () => Boolean(env('SMTP_HOST') && env('SMTP_USER') && env('SMTP_PASS'))

// Links in mail that an anonymous visitor triggers must not come from the
// request's Host header, which the visitor controls. Netlify sets URL itself.
export const appUrl = () => (env('APP_URL') || env('URL') || 'https://ctrl.unipu.hr').replace(/\/+$/, '')

/** Where "new application" notices go. */
export const notifyAddress = () => env('NOTIFY_EMAIL') || env('SMTP_USER')

let transport = null
function getTransport() {
  if (!transport) {
    const port = Number(env('SMTP_PORT') || 465)
    transport = nodemailer.createTransport({
      host: env('SMTP_HOST'),
      port,
      secure: port === 465,
      auth: { user: env('SMTP_USER'), pass: env('SMTP_PASS') },
      // An unreachable server must not hang the request for nodemailer's default two minutes.
      connectionTimeout: 8000,
      greetingTimeout: 8000,
      socketTimeout: 10000,
    })
  }
  return transport
}

/**
 * Never throws: a failed mail must not undo an approval or lose an application.
 * Returns { sent, error } with error 'smtp_off' or 'send_failed'.
 */
export async function sendMail({ to, subject, text, replyTo }) {
  if (!to) return { sent: false, error: 'no_recipient' }
  if (!mailConfigured()) {
    console.log(`[mail] SMTP not configured, not sending → ${to} | ${subject}`)
    return { sent: false, error: 'smtp_off' }
  }
  try {
    await getTransport().sendMail({
      from: env('MAIL_FROM') || env('SMTP_USER'),
      replyTo: replyTo || env('MAIL_REPLY_TO') || undefined,
      to,
      subject,
      text,
    })
    return { sent: true, error: null }
  } catch (err) {
    console.error(`[mail] sending to ${to} failed:`, err)
    return { sent: false, error: 'send_failed' }
  }
}
