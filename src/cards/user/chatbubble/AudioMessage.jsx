import { Check, CheckCheck } from "lucide-react";

const AudioMessage = ({ message }) => {
  const isSent = message.direction === "sent";

  return (
    <div className={`flex mb-3 ${isSent ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-xs rounded-xl px-3 py-3 shadow
        ${
          isSent
            ? "bg-[#DCF8C6] rounded-br-sm"
            : "bg-white border rounded-bl-sm"
        }`}
      >
        <audio controls className="w-full">
          <source src={message.audioUrl} />
        </audio>

        <div className="flex justify-end items-center gap-1 mt-2">
          <span className="text-[11px] text-gray-500">
            {message.time}
          </span>

          {isSent &&
            (message.status === "read" ? (
              <CheckCheck size={14} className="text-sky-500" />
            ) : (
              <Check size={14} className="text-gray-500" />
            ))}
        </div>
      </div>
    </div>
  );
};

export default AudioMessage;