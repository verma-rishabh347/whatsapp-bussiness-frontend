import {
  AlertTriangle,
  Clock3,
  MoreVertical,
  Trash2,
} from "lucide-react";
import api from "../../../../api/axios";
import { useState } from "react";
import UpdateConversation from "../UpdateConversation";

export default function ChatHeader({
  conversation = {},
  loadConversation,
  windowStatus,
}) {

  const [open, setOpen] = useState(false);
  const hasConversation = Boolean(conversation?.id);

  const handleSave = async () => {
    loadConversation?.();
    setOpen(false);
  };

  const handleDelete = async () => {
    if (!hasConversation) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this conversation?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/Conversation/${conversation.id}`);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="bg-white border-b border-gray-200">
      {/* Header */}
      <div className="h-20 px-6 flex items-center justify-between gap-4">
        {/* Left */}
        <div className="flex items-center gap-4 min-w-0">
          <div className="h-12 w-12 rounded-full bg-teal-500 flex items-center justify-center text-white text-xl font-semibold border-2 border-white shadow shrink-0">
            {(conversation.customerName || conversation.customerPhone || "U")
              .charAt(0)
              .toUpperCase()}
          </div>

          <div className="min-w-0">
            <h2 className="text-xl font-semibold text-gray-900 truncate">
              {hasConversation
                ? (conversation.customerName || "Unknown User")
                : "Conversation"}
            </h2>

            <p className="text-sm text-gray-500 mt-1 truncate">
              {hasConversation
                ? (conversation.customerPhone || "No phone number")
                : "Select a conversation to see details"}
            </p>
          </div>
        </div>
        {hasConversation && (
          <UpdateConversation
            open={open}
            onClose={() => setOpen(false)}
            conversation={conversation}
            onSave={handleSave}
          />
        )}

        {/* Right */}
        {hasConversation && (
          <div className="flex items-center gap-3 shrink-0">
            

            {windowStatus ? <div className="flex items-center gap-2 rounded-full bg-red-100 px-4 py-2 text-sm text-red-700">
              <Clock3 size={14} />
              <span>Expired </span>
            </div> : <div className="flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm text-green-700">
              
              <span>Not Expired</span>
            </div>}








            <button
              onClick={handleDelete}
              className="h-11 w-11 rounded-lg hover:bg-gray-100 flex items-center justify-center"
              aria-label="Delete conversation"
              title="Delete conversation"
            >
              <Trash2 className="text-gray-600" size={22} />
            </button>

            <button
              onClick={() => setOpen(true)}
              className="h-11 w-11 rounded-lg hover:bg-gray-100 flex items-center justify-center"
              aria-label="Edit conversation"
              title="Edit conversation"
            >
              <MoreVertical className="text-gray-600" size={22} />
            </button>
          </div>
        )}
      </div>

      {/* Warning Banner */}
      {windowStatus && (
        <div className="bg-red-50 border-t border-b border-red-200 px-8 py-1 flex items-center gap-4">
          <AlertTriangle className="text-red-600" size={20} />

          <span className="text-red-700 text-sm font-medium">
            24-hour window expired. Only template messages can be sent.
          </span>
        </div>
      )}
    </div>
  );
}
