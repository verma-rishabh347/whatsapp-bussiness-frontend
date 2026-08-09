import { FileText, Check, CheckCheck } from "lucide-react";

const TemplateMessage = ({ message }) => {
  const isSent = message.direction === "sent";

  return (
    <div
      className={`flex mb-3 ${
        isSent ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-md rounded-xl overflow-hidden shadow
        ${
          isSent
            ? "bg-[#DCF8C6] rounded-br-sm"
            : "bg-white border border-gray-200 rounded-bl-sm"
        }`}
      >
        {/* Header */}
        <div className="flex items-center gap-2 px-3 py-2 border-b bg-gray-50">
          <FileText size={18} className="text-green-600" />

          <div className="flex-1">
            <h3 className="font-medium text-sm">
              {message.templateName}
            </h3>

            <p className="text-xs text-gray-500">
              {message.category} • {message.language}
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="px-3 py-3">
          <p className="text-sm whitespace-pre-wrap text-gray-800">
            {message.body}
          </p>

          {message.parameters?.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {message.parameters.map((item, index) => (
                <span
                  key={index}
                  className="rounded-md bg-green-100 text-green-700 px-2 py-1 text-xs"
                >
                  {item}
                </span>
              ))}
            </div>
          )}
        </div>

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

export default TemplateMessage;