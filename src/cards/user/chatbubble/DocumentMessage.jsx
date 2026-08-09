import { FileText, Download, Check, CheckCheck } from "lucide-react";

const DocumentMessage = ({ message }) => {
  const isSent = message.direction === "sent";

  return (
    <div className={`flex mb-3 ${isSent ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-sm rounded-xl shadow overflow-hidden
          ${
            isSent
              ? "bg-[#DCF8C6] rounded-br-sm"
              : "bg-white border border-gray-200 rounded-bl-sm"
          }`}
      >
        <div className="flex items-center gap-3 p-3">
          {/* File Icon */}
          <div className="w-12 h-12 rounded-lg bg-red-100 flex items-center justify-center">
            <FileText className="text-red-600" size={28} />
          </div>

          {/* File Details */}
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-800 truncate">
              {message.fileName}
            </p>

            <p className="text-xs text-gray-500">
              {message.fileSize}
            </p>
          </div>

          {/* Download */}
          <a
            href={message.fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full hover:bg-gray-200 transition"
          >
            <Download size={18} />
          </a>
        </div>

        {/* Footer */}
        <div className="flex justify-end items-center gap-1 px-3 pb-2">
          <span className="text-[11px] text-gray-500">
            {message.time}
          </span>

          {isSent &&
            (message.status === "read" ? (
              <CheckCheck size={14} className="text-sky-500" />
            ) : message.status === "delivered" ? (
              <CheckCheck size={14} className="text-gray-500" />
            ) : (
              <Check size={14} className="text-gray-500" />
            ))}
        </div>
      </div>
    </div>
  );
};

export default DocumentMessage;