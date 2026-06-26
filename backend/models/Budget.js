// models/Budget.js

const mongoose = require("mongoose");

const budgetSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  month: String,
  amount: Number,
});

module.exports = mongoose.model("Budget", budgetSchema);