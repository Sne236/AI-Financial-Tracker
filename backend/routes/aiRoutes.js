import express from "express";
import { askFinanceAI } from "../controllers/aiController.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get("/test", (req, res) => {
  res.json({ message: "AI Route Working" });
});

router.post("/chat", protect, askFinanceAI);

export default router;