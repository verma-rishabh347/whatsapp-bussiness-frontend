import { Check, CheckCheck } from "lucide-react";

const TextMessage = ({ message }) => {
  const isSent = message.direction === "sent";

  return (
    <div
      className={`flex mb-2 ${
        isSent ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`relative max-w-[70%] rounded-xl px-3 py-2 shadow-sm break-words
        ${
          isSent
            ? "bg-[#DCF8C6] rounded-br-sm"
            : "bg-white border border-gray-200 rounded-bl-sm"
        }`}
      >
        {/* Message */}
        <p className="text-[15px] text-gray-800 whitespace-pre-wrap">
          {message.text}
        </p>

        {/* Time + Status */}
        <div className="mt-1 flex items-center justify-end gap-1">
          <span className="text-[11px] text-gray-500">
            {message.time}
          </span>

          {isSent && (
            <>
              {message.status === "sent" && (
                <Check size={14} className="text-gray-500" />
              )}

              {message.status === "delivered" && (
                <CheckCheck size={14} className="text-gray-500" />
              )}

              {message.status === "read" && (
                <CheckCheck size={14} className="text-sky-500" />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default TextMessage;