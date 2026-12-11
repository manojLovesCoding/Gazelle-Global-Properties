import nodemailer from "nodemailer";

const createEmailTransporter = () => {
  const smtpUser = process.env.SMTP_USER;
  const smtpAppPassword = process.env.SMTP_APP_PASSWORD;

  if (!smtpUser || !smtpAppPassword) {
    throw new Error(
      "SMTP_USER and SMTP_APP_PASSWORD must be configured.",
    );
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: smtpUser,
      pass: smtpAppPassword,
    },
  });
};

export default createEmailTransporter;