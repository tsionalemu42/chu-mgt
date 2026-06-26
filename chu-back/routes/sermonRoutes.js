import express from "express";
import {
  getSermons,
  getSermon,
  createSermon,
  updateSermon,
  deleteSermon
} from "../controllers/sermonController.js";
import { protect } from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", getSermons);
router.get("/:id", getSermon);
router.post("/", protect, roleMiddleware("admin", "secretary"), createSermon);
router.put("/:id", protect, roleMiddleware("admin", "secretary"), updateSermon);
router.delete("/:id", protect, roleMiddleware("admin"), deleteSermon);

export default router;
