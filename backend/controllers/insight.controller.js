export const getInsights = async (req, res) => {
  try {
    const Transaction = (await import("../models/transaction.models.js")).default;
    const Goal = (await import("../models/goal.models.js")).default;

    const userId = req.user._id;

    const transactions = await Transaction.find({ user: userId }).populate("category");
    const goals = await Goal.find({ user: userId });

    const income = transactions
      .filter(t => t.type === "income")
      .reduce((sum, t) => sum + t.amount, 0);

    const expense = transactions
      .filter(t => t.type === "expense")
      .reduce((sum, t) => sum + t.amount, 0);

    const savings = income - expense;

    const savingRate =
      income > 0
        ? ((savings / income) * 100).toFixed(1)
        : 0;

    const categoryMap = {};

    transactions
      .filter(t => t.type === "expense")
      .forEach(t => {
        const name = t.category?.name || "Others";

        categoryMap[name] =
          (categoryMap[name] || 0) + t.amount;
      });

    const highestCategory = Object.entries(categoryMap).sort(
      (a, b) => b[1] - a[1]
    )[0];

    let goalInsight = null;

    if (goals.length > 0) {

      const goal = goals[0];

      goalInsight = {
        name: goal.name,
        progress:
          ((goal.savedAmount / goal.targetAmount) * 100).toFixed(1),
      };

    }

    res.json({

      highestCategory,

      savingRate,

      savings,

      goal: goalInsight,

      recommendation:
        highestCategory
          ? `Reduce ${highestCategory[0]} expenses by ₹1000/month to save more.`
          : "Keep tracking your finances regularly."

    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }
};