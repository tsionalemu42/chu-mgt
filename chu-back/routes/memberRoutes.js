import express from "express";
import {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
  getMembersCount,
} from "../controllers/memberController.js";

const router = express.Router();

router.get("/count", getMembersCount);
router.get("/", getMembers);
router.get("/:id", getMemberById);
router.post("/", createMember)
router.put("/:id", updateMember);
router.delete("/:id", deleteMember);



export default router;
