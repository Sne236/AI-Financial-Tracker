import React, { useState, useEffect, useRef } from "react";
import { useChatStore } from "../store/useChatStore.js";
import { useAuthStore } from "../store/useAuthStore.js";
import {
  Send,
  Trash2,
  Loader,
  Bot,
  User,
  MessageSquare,
  AlertTriangle,
} from "lucide-react";
import toast from "react-hot-toast";

const formatDate = (iso) => {
  if (!iso) return "";
  return new Date(iso).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const ConfirmModal = ({ message, onConfirm, onCancel }) => (
  <dialog className="modal modal-open">
    <div className="modal-box max-w-sm">
      <div className="flex items-center gap-3 mb-4">
        <AlertTriangle className="text-warning" size={24} />
        <h3 className="font-bold text-lg">Are you sure?</h3>
      </div>
      <p className="text-sm text-base-content/70">{message}</p>
      <div className="modal-action">
        <button className="btn btn-ghost btn-sm" onClick={onCancel}>
          Cancel
        </button>
        <button className="btn btn-error btn-sm" onClick={onConfirm}>
          Delete
        </button>
      </div>
    </div>
    <form method="dialog" className="modal-backdrop" onClick={onCancel} />
  </dialog>
);

const ChatCard = ({ chat, onDelete }) => (
  <div className="card bg-base-100 border border-base-300 shadow-sm">
    <div className="card-body p-4 gap-3">
      <div className="flex items-start gap-3">
        <div className="avatar placeholder flex-shrink-0">
          <div className="bg-primary text-primary-content rounded-full w-8 h-8 flex items-center justify-center">
            <User size={16} />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-base-content/50 mb-1">You</p>
          <p className="text-sm font-medium break-words">{chat.question}</p>
        </div>
        <button
          className="btn btn-ghost btn-xs text-error flex-shrink-0"
          onClick={() => onDelete(chat._id)}
          title="Delete this chat"
        >
          <Trash2 size={14} />
        </button>
      </div>

      <div className="divider my-0" />

      <div className="flex items-start gap-3">
        <div className="avatar placeholder flex-shrink-0">
          <div className="bg-secondary text-secondary-content rounded-full w-8 h-8 flex items-center justify-center">
            <Bot size={16} />
          </div>
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-base-content/50 mb-1">AI Assistant</p>
          <p className="text-sm whitespace-pre-wrap break-words">
            {chat.answer}
          </p>
        </div>
      </div>

      <p className="text-xs text-base-content/40 text-right">
        {formatDate(chat.createdAt)}
      </p>
    </div>
  </div>
);

const AIAssistant = () => {
  const { authUser } = useAuthStore();
  const {
    chats,
    isLoading,
    isSending,
    fetchChats,
    sendMessage,
    deleteChat,
    clearAllChats,
  } = useChatStore();

  const [question, setQuestion] = useState("");
  const [confirmState, setConfirmState] = useState(null);

  const textareaRef = useRef(null);
  const listTopRef = useRef(null);

  useEffect(() => {
    fetchChats();
  }, [fetchChats]);

  const handleInput = (e) => {
    setQuestion(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  const handleSend = async () => {
    const trimmed = question.trim();
    if (!trimmed) {
      toast.error("Please enter a question");
      return;
    }

    setQuestion("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }

    const result = await sendMessage(trimmed);

    if (result && listTopRef.current) {
      listTopRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleKeyDown = (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  const requestDeleteSingle = (id) => setConfirmState({ type: "single", id });
  const requestDeleteAll = () => setConfirmState({ type: "all" });

  const handleConfirm = async () => {
    if (confirmState?.type === "single") {
      await deleteChat(confirmState.id);
    } else if (confirmState?.type === "all") {
      await clearAllChats();
    }
    setConfirmState(null);
  };

  return (
    <div className="flex flex-col gap-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <Bot size={28} className="text-secondary" />
            AI Finance Assistant
          </h2>
          <p className="text-base-content/60 text-sm mt-1">
            Ask anything about your finances. Powered by Llama3 via Ollama.
          </p>
        </div>

        {chats.length > 0 && (
          <button
            className="btn btn-outline btn-error btn-sm gap-1"
            onClick={requestDeleteAll}
          >
            <Trash2 size={14} />
            Clear All
          </button>
        )}
      </div>

      <div className="card bg-base-200 border border-base-300">
        <div className="card-body p-4 gap-3">
          <label className="text-sm font-medium">Ask a question</label>
          <textarea
            ref={textareaRef}
            className="textarea textarea-bordered w-full min-h-[80px] resize-none overflow-hidden"
            placeholder={`Hi ${authUser?.name?.split(" ")[0] || "there"}! Ask me about budgeting, savings, or your spending habits…`}
            value={question}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            disabled={isSending}
            rows={2}
          />
          <div className="flex items-center justify-between">
            <p className="text-xs text-base-content/40">
              Press Ctrl+Enter to send
            </p>
            <button
              className="btn btn-primary btn-sm gap-2"
              onClick={handleSend}
              disabled={isSending || !question.trim()}
            >
              {isSending ? (
                <>
                  <Loader size={14} className="animate-spin" />
                  Thinking…
                </>
              ) : (
                <>
                  <Send size={14} />
                  Send
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <div ref={listTopRef} />

        {isLoading ? (
          <div className="flex justify-center items-center py-16">
            <Loader size={32} className="animate-spin text-primary" />
          </div>
        ) : chats.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-base-content/40 gap-3">
            <MessageSquare size={48} strokeWidth={1} />
            <p className="text-lg font-medium">No conversations yet</p>
            <p className="text-sm">
              Send your first message above to get started.
            </p>
          </div>
        ) : (
          <>
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-base-content/70">
                Chat History{" "}
                <span className="badge badge-neutral badge-sm ml-1">
                  {chats.length}
                </span>
              </h3>
            </div>

            <div className="flex flex-col gap-3">
              {chats.map((chat) => (
                <ChatCard
                  key={chat._id}
                  chat={chat}
                  onDelete={requestDeleteSingle}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {confirmState && (
        <ConfirmModal
          message={
            confirmState.type === "all"
              ? "This will permanently delete all your chat history. This cannot be undone."
              : "This will permanently delete this chat."
          }
          onConfirm={handleConfirm}
          onCancel={() => setConfirmState(null)}
        />
      )}
    </div>
  );
};

export default AIAssistant;