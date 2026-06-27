
import React, { useEffect, useState } from "react";
import GoalCard from "../planner/GoalCard";
import GoalForm from "../planner/GoalForm";
import { Plus } from "lucide-react";
import { useGoalStore } from "../../store/useGoalStore";

const GoalsTracker = () => {
  const {
    goals,
    fetchGoals,
    createGoal,
    updateGoal,
  } = useGoalStore();

  const [showModal, setShowModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState(null);

  useEffect(() => {
    fetchGoals();
  }, []);

  const saveGoal = async (goalData) => {
    if (editingGoal) {
      await updateGoal(editingGoal._id, goalData);
    } else {
      await createGoal(goalData);
    }

    setEditingGoal(null);
    setShowModal(false);
  };

  const handleAddGoal = () => {
    setEditingGoal(null);
    setShowModal(true);
  };

  const handleEditGoal = (goal) => {
    setEditingGoal(goal);
    setShowModal(true);
  };

  return (
    <div className="space-y-6">

      <div className="flex items-center justify-between">

        <div>
          <h2 className="text-3xl font-bold">
            Goals & Planning
          </h2>

          <p className="text-gray-500">
            Track your financial goals
          </p>
        </div>

        <button
          className="btn btn-primary gap-2"
          onClick={handleAddGoal}
        >
          <Plus size={18} />
          Add Goal
        </button>

      </div>

      {goals.length === 0 ? (

        <div className="bg-base-100 rounded-2xl shadow-lg p-16 text-center">

          <img
            src="https://cdn-icons-png.flaticon.com/512/4076/4076549.png"
            alt="goal"
            className="w-28 mx-auto mb-5"
          />

          <h2 className="text-2xl font-bold">
            No Goals Added Yet
          </h2>

          <p className="text-gray-500 mt-2">
            Create your first financial goal.
          </p>

        </div>

      ) : (

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

          {goals.map((goal) => (
            <GoalCard
              key={goal._id}
              goal={goal}
              onEdit={handleEditGoal}
            />
          ))}

        </div>

      )}

      {showModal && (

        <dialog className="modal modal-open">

          <div className="modal-box">

            <GoalForm
              goal={editingGoal}
              onSave={saveGoal}
            />

            <div className="modal-action">

              <button
                className="btn"
                onClick={() => {
                  setShowModal(false);
                  setEditingGoal(null);
                }}
              >
                Cancel
              </button>

            </div>

          </div>

        </dialog>

      )}

    </div>
  );
};

export default GoalsTracker;

