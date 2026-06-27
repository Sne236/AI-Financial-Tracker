import Bill from "../models/bill.model.js";

// Get all bills
export const getBills = async (req, res) => {
  try {
    const bills = await Bill.find({ user: req.user.id }).sort({ dueDate: 1 });

    res.status(200).json(bills);
  } catch (error) {
    console.log("Get Bills Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Create bill
export const createBill = async (req, res) => {
  try {
    const bill = await Bill.create({
      ...req.body,
      user: req.user.id,
    });

    res.status(201).json(bill);
  } catch (error) {
    console.log("Create Bill Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Update bill
export const updateBill = async (req, res) => {
  try {
    const bill = await Bill.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      req.body,
      {
        new: true,
      }
    );

    if (!bill) {
      return res.status(404).json({
        message: "Bill not found",
      });
    }

    res.status(200).json(bill);
  } catch (error) {
    console.log("Update Bill Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

// Delete bill
export const deleteBill = async (req, res) => {
  try {
    const bill = await Bill.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!bill) {
      return res.status(404).json({
        message: "Bill not found",
      });
    }

    res.status(200).json({
      message: "Bill deleted successfully",
    });
  } catch (error) {
    console.log("Delete Bill Error:", error);
    res.status(500).json({ message: "Server Error" });
  }
};