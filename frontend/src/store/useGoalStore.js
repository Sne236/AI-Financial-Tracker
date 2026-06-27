
import { create } from "zustand";
import axios from "../lib/axiosInstance";
import toast from "react-hot-toast";

export const useGoalStore = create((set, get) => ({
  goals: [],
  isLoading: false,

  fetchGoals: async () => {
    try {
      set({ isLoading: true });

      const res = await axios.get("/goals");

      set({
        goals: res.data,
      });
    } catch (error) {
      console.log(error);

      toast.error("Failed to fetch goals");
    } finally {
      set({ isLoading: false });
    }
  },

  createGoal: async (goalData) => {
    try {
      const res = await axios.post("/goals", goalData);

      set({
        goals: [res.data, ...get().goals],
      });

      toast.success("Goal Added");
    } catch (error) {
      console.log(error);

      toast.error("Failed to add goal");
    }
  },

  updateGoal: async (id, goalData) => {
    try {
      const res = await axios.put(`/goals/${id}`, goalData);

      set({
        goals: get().goals.map((goal) =>
          goal._id === id ? res.data : goal
        ),
      });

      toast.success("Goal Updated");
    } catch (error) {
      console.log(error);

      toast.error("Update Failed");
    }
  },

  deleteGoal: async (id) => {
    try {
      await axios.delete(`/goals/${id}`);

      set({
        goals: get().goals.filter(
          (goal) => goal._id !== id
        ),
      });

      toast.success("Goal Deleted");
    } catch (error) {
      console.log(error);

      toast.error("Delete Failed");
    }
  },
}));

