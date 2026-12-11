import createEmailTransporter from "../config/email.js";

interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export const sendEmail = async ({
  to,
  subject,
  html,
  text,
}: SendEmailOptions): Promise<void> => {
  const fromName =
    process.env.SMTP_FROM_NAME || "Gazelle Global Properties";

  const fromEmail = process.env.SMTP_FROM_EMAIL;

  if (!fromEmail) {
    throw new Error("SMTP_FROM_EMAIL is not configured.");
  }

  const emailTransporter = createEmailTransporter();

  await emailTransporter.sendMail({
    from: `"${fromName}" <${fromEmail}>`,
    to,
    subject,
    html,
    text,
  });
};