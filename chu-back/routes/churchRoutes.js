import express from "express";

import {
  createChurch,
  getChurches,
  getChurchById,
  updateChurch,
  deleteChurch,
} from "../controllers/churchController.js";

const router = express.Router();

router.post("/", createChurch);
router.get("/", getChurches);
router.get("/:id", getChurchById);
router.put("/:id", updateChurch);
router.delete("/:id", deleteChurch);

export default router;