import express from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  getProfile,
  updateUser,
  deleteUser,
  getUsers,
  getUserById,
  getUserCount,
} from "../controllers/authController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/profile", protect, getProfile);
router.put("/:id", protect, updateUser);
router.delete("/:id", protect, deleteUser);
router.get("/", getUsers);
router.get("/count", getUserCount);
router.get("/:id", getUserById);

export default router;
