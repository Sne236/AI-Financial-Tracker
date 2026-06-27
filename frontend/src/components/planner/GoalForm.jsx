
import React, { useEffect, useState } from "react";

const GoalForm = ({ goal, onSave }) => {
  const [goalName, setGoalName] = useState("");
  const [targetAmount, setTargetAmount] = useState("");
  const [savedAmount, setSavedAmount] = useState("");

  useEffect(() => {
    if (goal) {
      setGoalName(goal.name || "");
      setTargetAmount(goal.targetAmount || "");
      setSavedAmount(goal.savedAmount || "");
    } else {
      setGoalName("");
      setTargetAmount("");
      setSavedAmount("");
    }
  }, [goal]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!goalName || !targetAmount) {
      alert("Please fill all required fields");
      return;
    }

    onSave({
      name: goalName,
      targetAmount: Number(targetAmount),
      savedAmount: Number(savedAmount || 0),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">

      <h2 className="text-2xl font-bold">
        {goal ? "Edit Goal" : "Add Financial Goal"}
      </h2>

      <div>
        <label className="label">
          <span className="label-text">
            Goal Name
          </span>
        </label>

        <input
          type="text"
          placeholder="Dream Car"
          className="input input-bordered w-full"
          value={goalName}
          onChange={(e) => setGoalName(e.target.value)}
        />
      </div>

      <div>
        <label className="label">
          <span className="label-text">
            Target Amount
          </span>
        </label>

        <input
          type="number"
          placeholder="1000000"
          className="input input-bordered w-full"
          value={targetAmount}
          onChange={(e) => setTargetAmount(e.target.value)}
        />
      </div>

      <div>
        <label className="label">
          <span className="label-text">
            Already Saved
          </span>
        </label>

        <input
          type="number"
          placeholder="250000"
          className="input input-bordered w-full"
          value={savedAmount}
          onChange={(e) => setSavedAmount(e.target.value)}
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary w-full"
      >
        {goal ? "Update Goal" : "Save Goal"}
      </button>

    </form>
  );
};

export default GoalForm;

