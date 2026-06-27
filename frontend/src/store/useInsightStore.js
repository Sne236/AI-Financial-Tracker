import { create } from "zustand";
import axiosInstance from "../lib/axiosInstance";

export const useInsightStore = create((set) => ({

  insights: null,
  loading: false,

  fetchInsights: async () => {

    try {

      set({ loading: true });

      const res = await axiosInstance.get("/insights");

      set({
        insights: res.data,
        loading: false,
      });

    } catch (err) {

      console.log(err);

      set({
        loading: false,
      });

    }

  },

}));