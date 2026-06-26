import express from "express";
import {
  createBudget,
  getBudgets,
  updateBudget,
  deleteBudget,
} from "../controllers/budgetController.js";

const router = express.Router();

// Create
router.post("/", createBudget);

// Read
router.get("/", getBudgets);

// Update
router.put("/:id", updateBudget);

// Delete
router.delete("/:id", deleteBudget);

export default router;