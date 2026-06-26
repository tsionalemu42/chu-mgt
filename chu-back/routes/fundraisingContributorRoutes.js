import express from "express";
import {
  createContributor,
  getContributors,
  getContributorById,
  updateContributor,
  deleteContributor
} from "../controllers/fundraisingContributorController.js";

const router = express.Router();

router.post("/", createContributor);
router.get("/", getContributors);
router.get("/:id", getContributorById);
router.put("/:id", updateContributor);
router.delete("/:id", deleteContributor);

export default router;