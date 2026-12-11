
export const ENQUIRY_PURPOSES = [
  "sale",
  "rent",
  "lease",
] as const;

export type EnquiryPurpose =
  (typeof ENQUIRY_PURPOSES)[number];

export const ENQUIRY_STATUSES = [
  "new",
  "contacted",
  "qualified",
  "converted",
  "closed",
] as const;

export type EnquiryStatus =
  (typeof ENQUIRY_STATUSES)[number];

export const ENQUIRY_STATUS_TRANSITIONS: Record<
  EnquiryStatus,
  readonly EnquiryStatus[]
> = {
  new: ["contacted", "closed"],
  contacted: ["qualified", "closed"],
  qualified: ["converted", "closed"],
  converted: [],
  closed: [],
};
