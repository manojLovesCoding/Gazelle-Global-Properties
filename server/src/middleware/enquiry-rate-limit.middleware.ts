
import { rateLimit } from "express-rate-limit";

export const enquiryRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,

  limit: 5,

  standardHeaders: "draft-8",
  legacyHeaders: false,

  message: {
    success: false,
    message:
      "Too many enquiry submissions. Please try again after 15 minutes.",
  },

  handler: (_req, res) => {
    res.status(429).json({
      success: false,
      message:
        "Too many enquiry submissions. Please try again after 15 minutes.",
    });
  },
});
