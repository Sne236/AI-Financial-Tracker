
import Goal from "../models/goal.models.js";

// Get all goals of logged-in user
const getGoals = async (req, res) => {
  try {
    const goals = await Goal.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json(goals);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Create Goal
const createGoal = async (req, res) => {
  try {
    const { name, targetAmount, savedAmount } = req.body;

    if (!name || !targetAmount) {
      return res.status(400).json({
        message: "Please provide goal name and target amount",
      });
    }

    const goal = await Goal.create({
      user: req.user._id,
      name,
      targetAmount,
      savedAmount: savedAmount || 0,
    });

    res.status(201).json(goal);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Update Goal
const updateGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({
        message: "Goal not found",
      });
    }

    if (goal.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        message: "Not Authorized",
      });
    }

    const updatedGoal = await Goal.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    res.status(200).json(updatedGoal);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

// Delete Goal
const deleteGoal = async (req, res) => {
  try {
    const goal = await Goal.findById(req.params.id);

    if (!goal) {
      return res.status(404).json({
        message: "Goal not found",
      });
    }

    if (goal.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({
        message: "Not Authorized",
      });
    }

    await goal.deleteOne();

    res.status(200).json({
      message: "Goal deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

export {
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal,
};

