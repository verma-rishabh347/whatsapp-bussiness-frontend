import { Check, CheckCheck } from "lucide-react";

const ImageMessage = ({ message }) => {
  const isSent = message.direction === "sent";

  return (
    <div className={`flex mb-3 ${isSent ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-sm rounded-xl overflow-hidden shadow
        ${
          isSent
            ? "bg-[#DCF8C6] rounded-br-sm"
            : "bg-white border border-gray-200 rounded-bl-sm"
        }`}
      >
        {/* Image */}
        <a
          href={message.imageUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img
            src={message.imageUrl}
            alt="Shared"
            className="w-full max-h-80 object-cover cursor-pointer hover:opacity-95 transition"
          />
        </a>

        {/* Caption */}
        {message.caption && (
          <div className="px-3 pt-2">
            <p className="text-sm text-gray-800 whitespace-pre-wrap">
              {message.caption}
            </p>
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-end items-center gap-1 px-3 py-2">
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

export default ImageMessage;