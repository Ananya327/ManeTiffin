import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import Admin from "../model/adminModel.js";

dotenv.config();

mongoose
  .connect(process.env.MONGO_URL, { dbName: process.env.DB_NAME })
  .then(() => console.log("✅ Connected to DB"))
  .catch((err) => console.error("❌ DB connection error:", err));

const createAdmin = async () => {
  try {
    const email = "naikananya02@gmail.com";
    const plainPassword = "Ananya@1234";

    // delete any existing admin with same email
    await Admin.deleteMany({ email });

    // hash password
    const hashedPassword = await bcrypt.hash(plainPassword, 10);

    // create new admin
    const admin = new Admin({ email, password: hashedPassword });
    await admin.save();

    console.log("✅ Admin created successfully!");
    console.log("📧 Email:", email);
    console.log("🔑 Password:", plainPassword);
    console.log("🔒 Hash:", hashedPassword);
    process.exit();
  } catch (err) {
    console.error("❌ Error creating admin:", err);
    process.exit(1);
  }
};

createAdmin();
