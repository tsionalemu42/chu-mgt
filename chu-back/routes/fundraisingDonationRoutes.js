import express from "express";
import {
  createDonation,
  getDonations,
  getDonationById,
  updateDonation,
  deleteDonation
} from "../controllers/fundraisingDonationController.js";

const router = express.Router();

router.post("/", createDonation);
router.get("/", getDonations);
router.get("/:id", getDonationById);
router.put("/:id", updateDonation);
router.delete("/:id", deleteDonation);

export default router;