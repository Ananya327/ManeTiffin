// backend/router.js
import { Router } from "express";

import adminRouter from "./src/controller/adminController.js";
import adminReset from "./src/middelware/resetpassword.js";

import ownerAuthRegister from "./src/controller/ownerAuthRegister.js";
import adminGetPendingOwners from "./src/controller/adminGetPendingOwners.js";
import adminapprovalorreject from "./src/controller/adminapprovalorreject.js";

import adminDashboardStats from "./src/controller/adminDashboardController.js";
import ownerLoginController from "./src/controller/ownerLoginController.js";
import ownerAddItem from "./src/controller/ownerAddItem.js";
import ownerGetItems from "./src/controller/ownerGetItems.js";
import ownerDeleteItem from "./src/controller/ownerDeleteItem.js";
import ownerEditItem from "./src/controller/owneredititem.js";
import ownerProfile from "./src/controller/ownerProfileController.js";
import ownerProfileImage from "./src/controller/ownerProfileImageController.js";

import userRegisterController from "./src/controller/userregister.js";
import userlogin from "./src/controller/userlogin.js"
import usergetitems from "./src/controller/userGetItems.js";
import UsergetCategory from "./src/controller/userGetCategoryItems.js";
import { searchItems } from "./src/controller/userSearchController.js";
import cartRoute from "./src/controller/cartController.js"
import orderRoute from "./src/controller/orderController.js";
import itemStockRoutes from "./src/controller/itemStock.js"
import feedbackRoutes from "./src/controller/feedbackController.js";
import userProfileController from "./src/controller/userProfileController.js";
import userUpdate from "./src/controller/userUpdateController.js";
import adminProfileController from "./src/controller/adminProfileController.js";
import adminOrderRoutes from "./src/controller/adminOrderController.js";
import ownerDashboardStats from "./src/controller/ownerDashboardStats.js";
import contactRouter from "./src/controller/contactController.js";


const router = (app) => {
  // admin router
  app.use("/api/admin", adminRouter);
  app.use("/api/admin", adminReset);
  app.use("/api/admin", adminDashboardStats);
  app.use("/api/admin", adminGetPendingOwners); // FIXED ✔
  app.use("/api/admin", adminapprovalorreject); // Approve/Reject logic

  // owner router
  app.use("/api/owner", ownerAuthRegister);
  app.use("/api/owner", ownerLoginController);
  app.use("/api/owner", ownerAddItem);
  app.use("/api/owner", ownerGetItems);
  app.use("/api/owner", ownerDeleteItem);
  app.use("/api/owner", ownerEditItem);
  app.use("/api/owner", ownerProfile);
  app.use("/api/owner", ownerProfileImage);
  app.use("/api/owner",adminReset)

  // user router
  app.use("/api/user", userRegisterController);
  app.use("/api/user",userlogin)
  app.use("/api/user",adminReset)
  app.use("/api/user", usergetitems);
  app.use("/api/user",UsergetCategory)
  app.get("/api/user/search", searchItems);
 app.use("/api/cart", cartRoute);
 app.use("/api/order", orderRoute);
 app.use("/api/owner", itemStockRoutes);
 app.use("/api/feedback", feedbackRoutes);
 app.use("/api/user", userProfileController);
 app.use("/api/user", userUpdate);
 app.use("/api/admin", adminProfileController);
 app.use("/api/admin/orders", adminOrderRoutes);
 app.use("/api/owner", ownerDashboardStats);
 app.use("/api/contact", contactRouter);
};

export default router;
