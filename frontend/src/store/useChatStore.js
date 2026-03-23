import { create } from "zustand";
import axios from "axios";
import toast from "react-hot-toast";

const axiosInstance = axios.create({
  baseURL: import.meta.env.MODE === "development" ? "http://localhost:5001/api" : "/api",
  withCredentials: true,
});

export const useChatStore = create((set, get) => ({
  messages: [],
  isTyping: false,

  sendMessage: async (projectId, text) => {
    const { messages } = get();
    const newUserMessage = { role: "user", content: text };
    
    set({ 
        messages: [...messages, newUserMessage],
        isTyping: true 
    });

    try {
      const res = await axiosInstance.post("/ai/chat", {
        projectId,
        message: text,
        history: messages,
      });

      const aiReply = { role: "ai", content: res.data.reply };
      set({ messages: [...get().messages, aiReply] });

      // If AI returned a manifest, it means the phase is complete
      if (res.data.manifest) {
        toast.success("Idea Architecture Locked. Proceed to Models.");
        // Returns manifest to the caller so it can update the wizard state
        return res.data.manifest;
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "AI Connection Error");
    } finally {
      set({ isTyping: false });
    }
    return null;
  },

  clearChat: () => set({ messages: [] }),
}));
