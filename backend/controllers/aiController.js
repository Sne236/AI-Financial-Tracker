import Chat from "../models/chat.models.js";
import Transaction from "../models/transaction.models.js";

const askAI = async (req, res) => {
  
  try {
    const { question } = req.body;

    if (!question || question.trim() === "") {
      return res.status(400).json({ message: "Question is required" });
    }

    const transactions = await Transaction.find({
  user: req.user._id,
}).populate("category");

const totalExpense = transactions
  .filter((t) => t.type === "expense")
  .reduce((sum, t) => sum + t.amount, 0);

const totalIncome = transactions
  .filter((t) => t.type === "income")
  .reduce((sum, t) => sum + t.amount, 0);

const totalSavings = totalIncome - totalExpense;

const categorySummary = {};

transactions
  .filter((t) => t.type === "expense")
  .forEach((t) => {
    const category = t.category?.name || "Other";

    categorySummary[category] =
      (categorySummary[category] || 0) + t.amount;
  });

const transactionSummary = transactions.map((t) => ({
  type: t.type,
  amount: t.amount,
  category: t.category?.name,
  description: t.description,
}));

    const ollamaUrl = process.env.OLLAMA_URL || "http://localhost:11434";

    let answer;
    try {
      const ollamaRes = await fetch(`${ollamaUrl}/api/generate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: process.env.OLLAMA_MODEL || "llama3",
          prompt: `
You are an AI Financial Advisor.

User Financial Data:

Total Income: ₹${totalIncome}

Total Expense: ₹${totalExpense}

Total Savings: ₹${totalSavings}

Category Wise Expenses:

${JSON.stringify(categorySummary, null, 2)}

Transactions:

${JSON.stringify(transactionSummary, null, 2)}

Rules:

- Use ONLY the financial data above.
- Never give generic financial advice.
- Always mention actual numbers.
- If asked about spending habits, identify highest spending categories.
- If asked whether expenses are high, compare expense vs income.
- If asked for suggestions, give recommendations based on actual spending.
- Keep answers concise and practical.
- If the user asks whether they are managing expenses correctly, analyze income, expenses, savings, and highest spending category before answering.

Question:

${question}
`,
          stream: false,
        }),
      });

      if (!ollamaRes.ok) {
        throw new Error(`Ollama responded with status ${ollamaRes.status}`);
      }

      const ollamaData = await ollamaRes.json();
      answer = ollamaData.response;
    } catch (ollamaError) {
      console.error("Ollama error:", ollamaError.message);
      return res.status(502).json({
        message:
          "AI service is unavailable. Make sure Ollama is running and the model is pulled.",
        detail: ollamaError.message,
      });
    }

    const chat = await Chat.create({
      user: req.user._id,
      question: question.trim(),
      answer,
    });

    return res.status(201).json(chat);
  } catch (error) {
    console.error("askAI error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

// ✅ THE CRITICAL FIX: .find() returns ALL chats as an array
// The old bug was using .findOne() which only returned ONE document
const getChatHistory = async (req, res) => {
  try {
    const chats = await Chat.find({ user: req.user._id }).sort({
      createdAt: -1,
    });

    return res.status(200).json(chats);
  } catch (error) {
    console.error("getChatHistory error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const deleteChat = async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.id);

    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    if (chat.user.toString() !== req.user._id.toString()) {
      return res
        .status(403)
        .json({ message: "Not authorized to delete this chat" });
    }

    await chat.deleteOne();

    return res.status(200).json({ id: req.params.id });
  } catch (error) {
    console.error("deleteChat error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

const clearAllChats = async (req, res) => {
  try {
    await Chat.deleteMany({ user: req.user._id });
    return res.status(200).json({ message: "All chats cleared" });
  } catch (error) {
    console.error("clearAllChats error:", error);
    return res.status(500).json({ message: "Server error" });
  }
};

export { askAI, getChatHistory, deleteChat, clearAllChats };