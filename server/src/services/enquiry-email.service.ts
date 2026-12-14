import { sendEmail } from "./email.service.js";

interface EnquiryNotificationInput {
  enquiryId: string;
  propertyTitle: string | null;
  customerName: string;
  email: string;
  phone: string;
  message: string;
  purpose: string;
}

interface EnquiryConfirmationInput {
  enquiryId: string;
  propertyTitle: string | null;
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

  const isGeneralEnquiry = enquiry.purpose === "general";
  const enquiryType = isGeneralEnquiry ? "General Contact" : "Property Enquiry";
  const propertyTitle = enquiry.propertyTitle || "General Contact";

  const customerName = escapeHtml(enquiry.customerName);
  const customerEmail = escapeHtml(enquiry.email);
  const customerPhone = escapeHtml(enquiry.phone);
  const escapedPropertyTitle = escapeHtml(propertyTitle);
  const purpose = escapeHtml(enquiry.purpose);
  const message = escapeHtml(enquiry.message);
  const enquiryId = escapeHtml(enquiry.enquiryId);

  await sendEmail({
    to: recipient,
    subject: `New ${enquiryType} - Gazelle Global Properties`,
    text: [
      `A new ${enquiryType.toLowerCase()} has been received.`,
      `Enquiry ID: ${enquiry.enquiryId}`,
      `Property: ${propertyTitle}`,
      `Customer: ${enquiry.customerName}`,
      `Email: ${enquiry.email}`,
      `Phone: ${enquiry.phone}`,
      `Purpose: ${enquiry.purpose}`,
      `Message: ${enquiry.message}`,
    ].join("\n"),
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto;">
        <h2>New ${enquiryType}</h2>
        <p>A visitor has submitted a new ${enquiryType.toLowerCase()} through Gazelle Global Properties.</p>
        <table style="width: 100%; border-collapse: collapse;">
          <tr><td><strong>Enquiry ID</strong></td><td>${enquiryId}</td></tr>
          <tr><td><strong>Property</strong></td><td>${escapedPropertyTitle}</td></tr>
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
  const isGeneralEnquiry = !enquiry.propertyTitle;
  const enquiryType = isGeneralEnquiry ? "general enquiry" : "property enquiry";
  const enquiryTitle = enquiry.propertyTitle || "General Contact";

  const customerName = escapeHtml(enquiry.customerName);
  const propertyTitle = escapeHtml(enquiryTitle);
  const enquiryId = escapeHtml(enquiry.enquiryId);

  await sendEmail({
    to: enquiry.email,
    subject: "We Have Received Your Enquiry - Gazelle Global Properties",
    text: [
      `Dear ${enquiry.customerName},`,
      "",
      "Thank you for contacting Gazelle Global Properties.",
      `We have successfully received your ${enquiryType}.`,
      "",
      `Enquiry Type: ${isGeneralEnquiry ? "General Contact" : "Property Enquiry"}`,
      `Property: ${propertyTitle}`,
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
        <p>We have successfully received your ${enquiryType}. Our team will review your request and contact you shortly.</p>
        <div style="background: #f5f7f5; padding: 20px; border-radius: 8px;">
          <h3 style="margin-top: 0;">Enquiry Details</h3>
          <p><strong>Enquiry Type:</strong> ${isGeneralEnquiry ? "General Contact" : "Property Enquiry"}</p>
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
