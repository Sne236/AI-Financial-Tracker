
import React, { useEffect, useState } from "react";

const BillForm = ({ bill, onSave }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("General");
  const [amount, setAmount] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [frequency, setFrequency] = useState("Monthly");
  const [status, setStatus] = useState("Pending");
  const [autoRenew, setAutoRenew] = useState(false);

  useEffect(() => {
    if (bill) {
      setName(bill.name);
      setCategory(bill.category);
      setAmount(bill.amount);
      setDueDate(bill.dueDate);
      setFrequency(bill.frequency);
      setStatus(bill.status);
      setAutoRenew(bill.autoRenew);
    } else {
      setName("");
      setCategory("General");
      setAmount("");
      setDueDate("");
      setFrequency("Monthly");
      setStatus("Pending");
      setAutoRenew(false);
    }
  }, [bill]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !amount || !dueDate) {
      alert("Please fill all required fields.");
      return;
    }

    onSave({
      name,
      category,
      amount: Number(amount),
      dueDate: Number(dueDate),
      frequency,
      status,
      autoRenew,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <h2 className="text-2xl font-bold">
        {bill ? "Edit Bill" : "Add Bill"}
      </h2>

      <input
        className="input input-bordered w-full"
        placeholder="Bill Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="input input-bordered w-full"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      />

      <input
        type="number"
        className="input input-bordered w-full"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <input
        type="number"
        min="1"
        max="31"
        className="input input-bordered w-full"
        placeholder="Due Date (Day)"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <select
        className="select select-bordered w-full"
        value={frequency}
        onChange={(e) => setFrequency(e.target.value)}
      >
        <option>Monthly</option>
        <option>Yearly</option>
      </select>

      <select
        className="select select-bordered w-full"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Pending</option>
        <option>Paid</option>
      </select>

      <label className="label cursor-pointer">
        <span className="label-text">Auto Renew</span>

        <input
          type="checkbox"
          className="toggle toggle-primary"
          checked={autoRenew}
          onChange={(e) => setAutoRenew(e.target.checked)}
        />
      </label>

      <button className="btn btn-primary w-full">
        {bill ? "Update Bill" : "Save Bill"}
      </button>

    </form>
  );
};

export default BillForm;

