import express from "express";
import {
  getPrayers,
  getPrayer,
  createPrayer,
  updatePrayer,
  deletePrayer
} from "../controllers/prayerController.js";
import { protect } from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", getPrayers);
router.get("/:id", getPrayer);
router.post("/", protect, roleMiddleware("admin", "secretary"), createPrayer);
router.put("/:id", protect, roleMiddleware("admin", "secretary"), updatePrayer);
router.delete("/:id", protect, roleMiddleware("admin"), deletePrayer);

export default router;
