import { Play, Check, CheckCheck } from "lucide-react";

const VideoMessage = ({ message }) => {
  const isSent = message.direction === "sent";

  return (
    <div className={`flex mb-3 ${isSent ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-sm rounded-xl overflow-hidden shadow
        ${
          isSent
            ? "bg-[#DCF8C6] rounded-br-sm"
            : "bg-white border rounded-bl-sm"
        }`}
      >
        <div className="relative">
          <video
            src={message.videoUrl}
            poster={message.thumbnail}
            controls
            className="w-full h-56 object-cover"
          />

          {!message.videoUrl && (
            <div className="h-56 flex items-center justify-center bg-gray-200">
              <Play className="text-gray-600" size={40} />
            </div>
          )}
        </div>

        {message.caption && (
          <p className="px-3 pt-2 text-sm text-gray-800">
            {message.caption}
          </p>
        )}

        <div className="flex justify-end items-center gap-1 px-3 pb-2">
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

export default VideoMessage;