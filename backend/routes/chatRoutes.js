import express from "express";
import {
  askAI,
  getChatHistory,
  deleteChat,
  clearAllChats,
} from "../controllers/aiController.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.use(protect);

router.post("/chat", askAI);
router.get("/history", getChatHistory);
router.delete("/history", clearAllChats);
router.delete("/history/:id", deleteChat);

export default router;