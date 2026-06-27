import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { getInsights } from "../controllers/insight.controller.js";

const router = express.Router();

router.get("/", protect, getInsights);

export default router;