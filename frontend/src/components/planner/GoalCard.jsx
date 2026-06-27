
import React from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useGoalStore } from "../../store/useGoalStore";

const GoalCard = ({ goal, onEdit }) => {
  const { deleteGoal } = useGoalStore();

  const percentage =
    goal.targetAmount > 0
      ? (goal.savedAmount / goal.targetAmount) * 100
      : 0;

  const handleDelete = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this goal?"
    );

    if (!confirmDelete) return;

    await deleteGoal(goal._id);
  };

  return (
    <div className="card bg-base-100 shadow-xl border border-base-200">

      <div className="card-body">

        <div className="flex justify-between items-center">

          <h2 className="card-title text-xl">
            🎯 {goal.name}
          </h2>

          <div className="flex gap-2">

            <button
              className="btn btn-circle btn-sm btn-warning"
              onClick={() => onEdit(goal)}
            >
              <Pencil size={16} />
            </button>

            <button
              className="btn btn-circle btn-sm btn-error"
              onClick={handleDelete}
            >
              <Trash2 size={16} />
            </button>

          </div>

        </div>

        <progress
          className="progress progress-primary w-full mt-3"
          value={percentage}
          max="100"
        ></progress>

        <div className="flex justify-between text-sm mt-2">
          <span>Saved</span>
          <span>{percentage.toFixed(1)}%</span>
        </div>

        <div className="flex justify-between font-semibold mt-2">
          <span>₹{goal.savedAmount.toLocaleString()}</span>
          <span>₹{goal.targetAmount.toLocaleString()}</span>
        </div>

      </div>

    </div>
  );
};

export default GoalCard;

