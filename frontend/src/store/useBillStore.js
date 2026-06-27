
import { create } from "zustand";
import axios from "../lib/axiosInstance";
import toast from "react-hot-toast";

export const useBillStore = create((set, get) => ({

    bills: [],
    isLoading: false,

    fetchBills: async () => {
        try {

            set({ isLoading: true });

            const res = await axios.get("/bills");

            set({
                bills: res.data
            });

        } catch (error) {

            console.log(error);

            toast.error("Failed to fetch bills");

        } finally {

            set({ isLoading: false });

        }
    },

    createBill: async (billData) => {

        try {

            const res = await axios.post("/bills", billData);

            set({
                bills: [res.data, ...get().bills]
            });

            toast.success("Bill Added");

        } catch (error) {

            console.log(error);

            toast.error("Failed to create bill");

        }

    },

    updateBill: async (id, billData) => {

        try {

            const res = await axios.put(`/bills/${id}`, billData);

            set({
                bills: get().bills.map((bill) =>
                    bill._id === id ? res.data : bill
                )
            });

            toast.success("Bill Updated");

        } catch (error) {

            console.log(error);

            toast.error("Failed to update bill");

        }

    },

    deleteBill: async (id) => {

        try {

            await axios.delete(`/bills/${id}`);

            set({
                bills: get().bills.filter(
                    (bill) => bill._id !== id
                )
            });

            toast.success("Bill Deleted");

        } catch (error) {

            console.log(error);

            toast.error("Failed to delete bill");

        }

    }

}));

