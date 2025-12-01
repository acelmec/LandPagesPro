import { db } from "./db";
import { admins } from "@shared/schema";
import bcrypt from "bcryptjs";

export async function seed() {
  try {
    // Check if admin exists
    const existing = await db.select().from(admins).limit(1);
    if (existing.length > 0) {
      console.log("Admin already exists, skipping seed");
      return;
    }

    // Create default admin
    const passwordHash = await bcrypt.hash("admin123", 10);
    await db.insert(admins).values({
      email: "admin@corretora.com",
      passwordHash
    });

    console.log("✅ Admin created: admin@corretora.com / admin123");
  } catch (error) {
    console.error("Seed failed:", error);
  }
}
