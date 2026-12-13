import type { RequestHandler } from "express";

import Settings from "../models/Settings.js";

export const getPublicSettings: RequestHandler = async (_req, res, next) => {
  try {
    let settings = await Settings.findOne();

    if (!settings) {
      settings = await Settings.create({});
    }

    const publicSettings = {
      companyProfile: {
        companyName: settings.companyProfile.companyName,
        tagline: settings.companyProfile.tagline,
        description: settings.companyProfile.description,
        logo: settings.companyProfile.logo,
        websiteUrl: settings.companyProfile.websiteUrl,
      },
      businessContact: {
        phone: settings.businessContact.phone,
        email: settings.businessContact.email,
        whatsapp: settings.businessContact.whatsapp,
        address: settings.businessContact.address,
        city: settings.businessContact.city,
        state: settings.businessContact.state,
        country: settings.businessContact.country,
        postalCode: settings.businessContact.postalCode,
        googleMapsUrl: settings.businessContact.googleMapsUrl,
      },
      socialMedia: {
        instagram: settings.socialMedia.instagram,
        facebook: settings.socialMedia.facebook,
        linkedin: settings.socialMedia.linkedin,
        youtube: settings.socialMedia.youtube,
      },
    };

    res.status(200).json({
      success: true,
      message: "Public settings retrieved successfully.",
      data: {
        settings: publicSettings,
      },
    });
  } catch (error) {
    next(error);
  }
};
