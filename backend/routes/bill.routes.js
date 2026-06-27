
import express from "express";

import {
  getBills,
  createBill,
  updateBill,
  deleteBill,
} from "../controllers/bill.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/", protect, getBills);

router.post("/", protect, createBill);

router.put("/:id", protect, updateBill);

router.delete("/:id", protect, deleteBill);

export default router;

