import React from "react";
import { User } from "lucide-react";

const ConversationItem = ({ item, selected, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={`flex items-center justify-between p-4 border-b border-gray-200 cursor-pointer transition ${
        selected ? "bg-green-100" : "hover:bg-gray-50"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-700">
          <User size={22} />
        </div>

        <div>
          <h3 className="font-semibold text-gray-800">
            {item.customerName || item.customerPhone}
          </h3>

          <p className="text-sm text-gray-500 truncate max-w-[220px]">
            {item.lastMessagePreview}
          </p>
        </div>
      </div>

      <div className="flex flex-col items-end gap-2">
        <span className="text-xs text-gray-400">
          {new Date(item.lastMessageAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>

        {item.unreadCount > 0 && (
          <span className="min-w-5 h-5 px-1 rounded-full bg-green-600 text-white text-xs flex items-center justify-center">
            {item.unreadCount}
          </span>
        )}
      </div>
    </div>
  );
};

export default ConversationItem;