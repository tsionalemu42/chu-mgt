import express from "express";

import {
  createAnnouncement,
  getAnnouncements,
  getAnnouncementById,
  updateAnnouncement,
  deleteAnnouncement,
  getAnnouncementCount,
  getActiveAnnouncements,
} from "../controllers/announcementController.js";

const router = express.Router();

/* ===========================
   COUNT
=========================== */
router.get("/count", getAnnouncementCount);

/* ===========================
   ACTIVE ANNOUNCEMENTS
=========================== */
router.get("/active", getActiveAnnouncements);

/* ===========================
   GET ALL ANNOUNCEMENTS
=========================== */
router.get("/", getAnnouncements);

/* ===========================
   GET ANNOUNCEMENT BY ID
=========================== */
router.get("/:id", getAnnouncementById);

/* ===========================
   CREATE ANNOUNCEMENT
=========================== */
router.post("/", createAnnouncement);

/* ===========================
   UPDATE ANNOUNCEMENT
=========================== */
router.put("/:id", updateAnnouncement);

/* ===========================
   DELETE ANNOUNCEMENT
=========================== */
router.delete("/:id", deleteAnnouncement);

export default router;