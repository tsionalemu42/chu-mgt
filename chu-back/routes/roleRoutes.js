import express from "express";

import {
  createRole,
  getRoles,
  getRoleById,
  updateRole,
  deleteRole,
  getRoleCount,
} from "../controllers/roleController.js";

const router = express.Router();

/* COUNT */
router.get("/count", getRoleCount);

/* GET ALL */
router.get("/", getRoles);

/* GET BY ID */
router.get("/:id", getRoleById);

/* CREATE */
router.post("/", createRole);

/* UPDATE */
router.put("/:id", updateRole);

/* DELETE */
router.delete("/:id", deleteRole);

export default router;