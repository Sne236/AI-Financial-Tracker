import { create } from "zustand";
import axiosInstance from "../lib/axiosInstance.js";
import toast from "react-hot-toast";

export const useChatStore = create((set) => ({
  chats: [],
  isLoading: false,
  isSending: false,

  fetchChats: async () => {
    try {
      set({ isLoading: true });
      const response = await axiosInstance.get("/ai/history");
      set({ chats: Array.isArray(response.data) ? response.data : [] });
    } catch (error) {
      console.error("fetchChats error:", error);
      toast.error(error.response?.data?.message || "Failed to load chat history");
      set({ chats: [] });
    } finally {
      set({ isLoading: false });
    }
  },

  sendMessage: async (question) => {
    if (!question.trim()) return null;

    try {
      set({ isSending: true });
      const response = await axiosInstance.post("/ai/chat", { question });
      const newChat = response.data;

      // Prepend newest chat to top — no extra API call needed
      set((state) => ({ chats: [newChat, ...state.chats] }));

      return newChat;
    } catch (error) {
      console.error("sendMessage error:", error);
      toast.error(error.response?.data?.message || "Failed to get AI response");
      return null;
    } finally {
      set({ isSending: false });
    }
  },

  deleteChat: async (id) => {
    try {
      await axiosInstance.delete(`/ai/history/${id}`);
      set((state) => ({
        chats: state.chats.filter((c) => c._id !== id),
      }));
      toast.success("Chat deleted");
    } catch (error) {
      console.error("deleteChat error:", error);
      toast.error(error.response?.data?.message || "Failed to delete chat");
    }
  },

  clearAllChats: async () => {
    try {
      await axiosInstance.delete("/ai/history");
      set({ chats: [] });
      toast.success("Chat history cleared");
    } catch (error) {
      console.error("clearAllChats error:", error);
      toast.error(error.response?.data?.message || "Failed to clear chats");
    }
  },
}));