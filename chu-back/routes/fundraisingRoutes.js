import express from "express";
import {
  createFundraising,
  getFundraisings,
  getFundraisingById,
  updateFundraising,
  deleteFundraising,
} from "../controllers/fundraisingController.js";

const router = express.Router();

// ================= GET ALL =================
router.get("/", getFundraisings);

// ================= GET BY ID =================
router.get("/:id", getFundraisingById);

// ================= CREATE =================
router.post("/", createFundraising);

// ================= UPDATE =================
router.put("/:id", updateFundraising);

// ================= DELETE =================
router.delete("/:id", deleteFundraising);

export default router;