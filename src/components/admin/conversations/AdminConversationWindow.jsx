
import {
  Check,
  CheckCheck,
  FileText,
  Image,
  Play,
  Mic,
} from "lucide-react";
import ChatHeader from "../../user/conversation/chat/ChatHeader";
import ChatFooter from "../../user/conversation/chat/ChatFooter";

const messages = [
  {
    id: 1,
    direction: "received",
    type: "text",
    text: "Hi",
    time: "16:59"
  },
  {
    id: 2,
    direction: "sent",
    type: "template",
    templateName: "otp_for_authorization",
    time: "10:50",
    status: "read"
  },
  {
    id: 3,
    direction: "sent",
    type: "image",
    mediaUrl: "/images/demo.jpg",
    caption: "Product Image",
    time: "11:20",
    status: "delivered"
  },
  {
    id: 4,
    direction: "received",
    type: "document",
    fileName: "Invoice.pdf",
    mediaUrl: "#",
    time: "12:15"
  }
];


export default function AdminConversationWindow() {
  return (


    <div className="flex flex-col h-screen w-full">

    <ChatHeader/>
   
    <div
      className="flex-1 overflow-y-auto p-6 space-y-3 bg-[#efeae2]"
      style={{
        backgroundImage:
          "url('https://www.transparenttextures.com/patterns/cubes.png')",
      }}
    >
      <div className="flex justify-center">
        <span className="bg-white px-4 py-1 rounded-full text-xs shadow">
          TODAY
        </span>
      </div>

      {messages.map ((msg) => (
        <div
          key={msg.id}
          className={`flex ${
            msg.direction === "sent"
              ? "justify-end"
              : "justify-start"
          }`}
        >
          <div
            className={`max-w-md rounded-xl px-4 py-3 shadow
            ${
              msg.direction === "sent"
                ? "bg-[#d9fdd3]"
                : "bg-white"
            }`}
          >
            {msg.type === "text" && (
              <p className="text-gray-800">{msg.text}</p>
            )}

            {msg.type === "template" && (
              <>
                <p className="text-green-700 text-xs font-semibold uppercase">
                  Template
                </p>

                <p className="font-semibold mt-1">
                  {msg.templateName}
                </p>
              </>
            )}

            {msg.type === "image" && (
              <>
                <img
                  src={msg.mediaUrl}
                  className="rounded-lg mb-2 max-h-72"
                />

                {msg.caption && (
                  <p>{msg.caption}</p>
                )}
              </>
            )}

            {msg.type === "document" && (
              <a
                href={msg.mediaUrl}
                className="flex items-center gap-2"
              >
                <FileText size={22} />
                {msg.fileName}
              </a>
            )}

            {msg.type === "audio" && (
              <div className="flex items-center gap-3">
                <Mic />
                Voice Message
              </div>
            )}

            {msg.type === "video" && (
              <div className="flex items-center gap-2">
                <Play />
                Video
              </div>
            )}

            <div className="flex justify-end items-center gap-1 mt-2">
              <span className="text-xs text-gray-500">
                {msg.time}
              </span>

              {msg.direction === "sent" && (
                <>
                  {msg.status === "sent" && (
                    <Check size={14} />
                  )}

                  {msg.status === "delivered" && (
                    <CheckCheck
                      size={14}
                      className="text-gray-500"
                    />
                  )}

                  {msg.status === "read" && (
                    <CheckCheck
                      size={14}
                      className="text-sky-500"
                    />
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>




    <ChatFooter/>



     </div>
  );
}