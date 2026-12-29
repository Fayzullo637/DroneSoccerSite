import nodemailer from "nodemailer";

/**
 * Sends mail through Brevo's HTTP API when BREVO_API_KEY is set (free hosts block the SMTP
 * ports), otherwise through Gmail SMTP.
 */
const BREVO_URL = process.env.BREVO_API_URL || "https://api.brevo.com/v3/smtp/email";

const sender = () =>
  process.env.MAIL_FROM || process.env.SMTP_EMAIL || process.env.NOTIFICATION_EMAIL;

export function mailConfigured(): boolean {
  const transport =
    process.env.BREVO_API_KEY || (process.env.SMTP_EMAIL && process.env.SMTP_PASSWORD);
  return !!transport && !!sender();
}

export async function sendMail(mail: {
  to: string;
  subject: string;
  html: string;
  fromName?: string;
}): Promise<void> {
  const from = { name: mail.fromName ?? "DroneSoccer", email: sender()! };

  if (process.env.BREVO_API_KEY) {
    const res = await fetch(BREVO_URL, {
      method: "POST",
      headers: { "api-key": process.env.BREVO_API_KEY, "content-type": "application/json" },
      body: JSON.stringify({
        sender: from,
        to: [{ email: mail.to }],
        subject: mail.subject,
        htmlContent: mail.html,
      }),
      signal: AbortSignal.timeout(15_000),
    });
    if (!res.ok) throw new Error(`Brevo answered ${res.status}: ${(await res.text()).slice(0, 300)}`);
    return;
  }

  await nodemailer
    .createTransport({
      host: "smtp.gmail.com",
      port: 587,
      secure: false,
      requireTLS: true,
      auth: { user: process.env.SMTP_EMAIL, pass: process.env.SMTP_PASSWORD },
    })
    .sendMail({
      from: { name: from.name, address: from.email },
      to: mail.to,
      subject: mail.subject,
      html: mail.html,
    });
}
