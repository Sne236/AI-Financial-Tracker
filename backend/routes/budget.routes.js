// routes/budgetRoutes.js

const express = require("express");
const Budget = require("../models/Budget");

const router = express.Router();

router.post("/", async (req, res) => {
  const budget = await Budget.create(req.body);
  res.status(201).json(budget);
});

router.get("/:month", async (req, res) => {
  const budget = await Budget.findOne({
    month: req.params.month,
  });

  res.json(budget);
});

module.exports = router;