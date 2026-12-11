import { sendEmail } from "./email.service.js";

interface EnquiryNotificationInput {
  enquiryId: string;
  propertyTitle: string;
  customerName: string;
  email: string;
  phone: string;
  message: string;
  purpose: string;
}

interface EnquiryConfirmationInput {
  enquiryId: string;
  propertyTitle: string;
  customerName: string;
  email: string;
}

const escapeHtml = (value: string): string => {
  const entities: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  return value.replace(/[&<>"']/g, (character) => {
    return entities[character] ?? character;
  });
};

// Internal notification to the Gazelle team.
export const sendEnquiryNotification = async (
  enquiry: EnquiryNotificationInput,
): Promise<void> => {
  const recipient = process.env.ENQUIRY_NOTIFICATION_EMAIL;

  if (!recipient) {
    throw new Error("ENQUIRY_NOTIFICATION_EMAIL is not configured.");
  }

  const customerName = escapeHtml(enquiry.customerName);
  const customerEmail = escapeHtml(enquiry.email);
  const customerPhone = escapeHtml(enquiry.phone);
  const propertyTitle = escapeHtml(enquiry.propertyTitle);
  const purpose = escapeHtml(enquiry.purpose);
  const message = escapeHtml(enquiry.message);

  await sendEmail({
    to: recipient,
    subject: `New Property Enquiry - ${enquiry.propertyTitle}`,
    text: [
      "A new property enquiry has been received.",
      `Enquiry ID: ${enquiry.enquiryId}`,
      `Property: ${enquiry.propertyTitle}`,
      `Customer: ${enquiry.customerName}`,
      `Email: ${enquiry.email}`,
      `Phone: ${enquiry.phone}`,
      `Purpose: ${enquiry.purpose}`,
      `Message: ${enquiry.message}`,
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
        <h2>New Property Enquiry</h2>
        <p>A visitor has submitted a new property enquiry through Gazelle Global Properties.</p>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td><strong>Enquiry ID</strong></td><td>${escapeHtml(enquiry.enquiryId)}</td></tr>
          <tr><td><strong>Property</strong></td><td>${propertyTitle}</td></tr>
          <tr><td><strong>Customer</strong></td><td>${customerName}</td></tr>
          <tr><td><strong>Email</strong></td><td>${customerEmail}</td></tr>
          <tr><td><strong>Phone</strong></td><td>${customerPhone}</td></tr>
          <tr><td><strong>Purpose</strong></td><td>${purpose}</td></tr>
        </table>
        <h3>Customer Message</h3>
        <p style="white-space: pre-wrap;">${message}</p>
        <p>Please log in to the admin dashboard to manage this enquiry.</p>
        <p>Gazelle Global Properties</p>
      </div>
    `,
  });
};

// Confirmation email to the customer.
export const sendEnquiryConfirmation = async (
  enquiry: EnquiryConfirmationInput,
): Promise<void> => {
  const customerName = escapeHtml(enquiry.customerName);
  const propertyTitle = escapeHtml(enquiry.propertyTitle);
  const enquiryId = escapeHtml(enquiry.enquiryId);

  await sendEmail({
    to: enquiry.email,
    subject:
      "We Have Received Your Property Enquiry - Gazelle Global Properties",
    text: [
      `Dear ${enquiry.customerName},`,
      "",
      "Thank you for contacting Gazelle Global Properties.",
      "We have successfully received your property enquiry.",
      "",
      `Property: ${enquiry.propertyTitle}`,
      `Enquiry Reference: ${enquiry.enquiryId}`,
      "",
      "Our team will review your enquiry and contact you shortly.",
      "",
      "Thank you for choosing Gazelle Global Properties.",
      "Your Property. Our Commitment.",
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; color: #333; line-height: 1.6;">
        <h2 style="color: #174D3A;">Gazelle Global Properties</h2>
        <p>Dear ${customerName},</p>
        <p>Thank you for contacting Gazelle Global Properties.</p>
        <p>We have successfully received your property enquiry. Our team will review your request and contact you shortly.</p>
        <div style="background: #f5f7f5; padding: 20px; border-radius: 8px;">
          <h3 style="margin-top: 0;">Enquiry Details</h3>
          <p><strong>Property:</strong> ${propertyTitle}</p>
          <p><strong>Reference ID:</strong> ${enquiryId}</p>
        </div>
        <p>Please keep your enquiry reference ID for future communication.</p>
        <p>Thank you for choosing Gazelle Global Properties.</p>
        <p><strong>Your Property. Our Commitment.</strong></p>
      </div>
    `,
  });
};
