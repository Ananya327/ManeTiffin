import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./src/helper/database.js";
import router from "./router.js";
import path from "path";

const _dirname = path.resolve();

dotenv.config();

const app = express();

// ✅ Allow JSON and CORS
app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Connect MongoDB
connectDB();
router(app);
// ⭐ FIX: Make uploads folder publicly accessible
app.use(
  "/public/uploads",
  express.static(path.join(_dirname, "public/uploads"))
);
app.use("/products", express.static(path.join(_dirname, "public/products")));
app.use("/profile", express.static(path.join(_dirname, "public/profile")));
app.use(
  "/adminprofile",
  express.static(path.join(_dirname, "public/adminprofile"))
);




// ✅ Use Routes


// ✅ Start Server
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on port ${process.env.PORT}`);
});
