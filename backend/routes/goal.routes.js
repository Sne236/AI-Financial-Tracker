
import express from "express";

import {
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal,
} from "../controllers/goal.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

// Get all goals
router.get("/", protect, getGoals);

// Create goal
router.post("/", protect, createGoal);

// Update goal
router.put("/:id", protect, updateGoal);

// Delete goal
router.delete("/:id", protect, deleteGoal);

export default router;

