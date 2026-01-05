import express from "express";
import protectRoute from "../middleware/protectRoute.js";
import {
  findUserById,
  updatePassword,
  deleteUserById,
  registerAdmin,
  loginAdmin,
  registerUser,
  loginShopkeeper,
  logout

} from "../controllers/user.controller.js";
import uploader from "../middleware/uploader.js";

const router = express.Router();

router.post("/register-admin", registerAdmin);
router.post("/register", uploader.single("image"), registerUser);
router.post("/login-admin",   loginAdmin);
router.post("/login-shopkeeper",   loginShopkeeper);
router.get("/user-info", protectRoute, findUserById);
router.put("/update-password", protectRoute, updatePassword);
router.delete("/users/:userId", protectRoute, deleteUserById);
router.post("/logout", logout);


export default router;
