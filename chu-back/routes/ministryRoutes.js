import express from "express";
import {
  getMinistries,
  getMinistry,
  createMinistry,
  updateMinistry,
  deleteMinistry,
  getMinistryMembers 
} from "../controllers/ministryController.js";
import { protect } from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

router.get("/", getMinistries);
router.get("/:id/members", getMinistryMembers);
router.get("/:id", getMinistry);
router.post("/", createMinistry);
router.put("/:id", updateMinistry);
router.delete("/:id", deleteMinistry);

export default router;
