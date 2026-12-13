
import type { RequestHandler } from "express";

import Settings from "../models/Settings.js";
import ApiError from "../utils/ApiError.js";
import { updateSettingsSchema } from "../validations/settings.validation.js";

export const getSettings: RequestHandler = async (_req, res, next) => {
  try {
    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create({});
    }

    res.status(200).json({
      success: true,
      message: "Settings retrieved successfully.",
      data: {
        settings,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const updateSettings: RequestHandler = async (req, res, next) => {
  try {
    const validation = updateSettingsSchema.safeParse(req.body);

    if (!validation.success) {
      throw new ApiError(
        400,
        validation.error.issues[0]?.message ||
          "Invalid settings data.",
      );
    }

    const updates = validation.data;

    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create({});
    }

    // Update only the supplied sections.
    // Other settings sections remain unchanged.
    for (const [section, values] of Object.entries(updates)) {
      if (values) {
        settings.set(section, values);
      }
    }

    await settings.save();

    res.status(200).json({
      success: true,
      message: "Settings updated successfully.",
      data: {
        settings,
      },
    });
  } catch (error) {
    next(error);
  }
};
