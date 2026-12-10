import "dotenv/config";

import connectDB from "../config/database.js";
import User from "../models/User.js";
import { hashPassword } from "../utils/password.js";

const createAdmin = async (): Promise<void> => {
  try {
    const name = process.env.ADMIN_NAME;
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
    const password = process.env.ADMIN_PASSWORD;

    if (!name || !email || !password) {
      throw new Error(
        "ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD must be configured.",
      );
    }

    if (password.length < 12) {
      throw new Error("Admin password must be at least 12 characters.");
    }

    await connectDB();

    const existingAdmin = await User.findOne({
      role: "admin",
    });

    if (existingAdmin) {
      throw new Error(
        "An administrator already exists. Admin creation stopped.",
      );
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      throw new Error("A user with this email already exists.");
    }

    const hashedPassword = await hashPassword(password);

    await User.create({
      name,
      email,
      password: hashedPassword,
      role: "admin",
      isActive: true,
    });

    console.log("Initial administrator created successfully.");
    console.log(`Admin email: ${email}`);
  } catch (error) {
    console.error("Admin setup failed:", error);
    process.exitCode = 1;
  } finally {
    const mongoose = await import("mongoose");
    await mongoose.default.disconnect();
  }
};

void createAdmin();
