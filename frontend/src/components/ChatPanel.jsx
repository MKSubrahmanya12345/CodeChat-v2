import React, { useState, useEffect, useRef } from "react";
import { Send, Loader } from "lucide-react";
import { useChatStore } from "../store/useChatStore";
import { useWizardStore } from "../store/useWizardStore";

const ChatPanel = () => {
  const [input, setInput] = useState("");
  const { currentPhase, updateIdea, setPhase } = useWizardStore();
  const { messages, sendMessage, isTyping } = useChatStore();
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;

    const currentInput = input;
    setInput("");
    
    // For now, using a placeholder "primary-project" ID if no real project loaded
    const manifest = await sendMessage("primary-project", currentInput);
    
    if (manifest) {
      updateIdea(manifest);
      // Optional: auto-advance to phase 2
      // setTimeout(() => setPhase(2), 2000);
    }
  };

  return (
    <div className="bg-base-100 rounded-xl p-4 flex flex-col h-full border border-base-300 shadow-inner">
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        {messages.length === 0 && (
          <div className="chat chat-start">
             <div className="chat-bubble bg-base-200 border-none text-base-content/70">
                Architectural session initialized. Phase 1: Idea Interrogation.
                What application are we building today?
             </div>
          </div>
        )}

        {messages.map((m, i) => (
          <div key={i} className={`chat ${m.role === "user" ? "chat-end" : "chat-start"}`}>
            <div className={`chat-bubble ${m.role === "user" ? "chat-bubble-primary shadow-lg" : "bg-base-200 text-base-content border-none"}`}>
              {m.content}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="chat chat-start">
            <div className="chat-bubble bg-base-200 opacity-50 flex items-center gap-2">
               <span className="loading loading-dots loading-xs"></span>
               Executing logic...
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>

      <form onSubmit={handleSend} className="mt-4 flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Describe your idea or answer the architect..."
          className="input input-bordered flex-1 focus:outline-primary transition-all bg-base-200/50"
          autoFocus
        />
        <button type="submit" className="btn btn-primary" disabled={isTyping}>
          {isTyping ? <Loader className="animate-spin size-5" /> : <Send className="size-5" />}
        </button>
      </form>
    </div>
  );
};

export default ChatPanel;
