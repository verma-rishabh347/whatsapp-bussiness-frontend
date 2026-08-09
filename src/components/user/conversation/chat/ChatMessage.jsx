import { useEffect, useState } from "react";
import {
  Check,
  CheckCheck,
  FileText,
  Play,
  Mic,
} from "lucide-react";
import ChatHeader from "./ChatHeader";
import ChatFooter from "./ChatFooter";
import api from "../../../../api/axios";

export default function ChatMessage({ selectedConversation }) {
  const [messages, setMessages] = useState([]);
  const [windowStatus, setWindowStatus] = useState(false);

  useEffect(() => {
    if (!selectedConversation?.id) return;

    let ignore = false;

    const loadConversationData = async () => {
      try {
        const [messagesRes, windowRes] = await Promise.all([
          api.get(`/Message/${selectedConversation.id}`),
          api.get(`/Conversation/WindowExpiryTime/${selectedConversation.id}`),
        ]);

        if (ignore) return;

        setMessages(messagesRes.data.data ?? []);
        setWindowStatus(Boolean(windowRes.data?.data));
      } catch (err) {
        if (!ignore) {
          console.log(err);
        }
      }
    };

    loadConversationData();

    return () => {
      ignore = true;
    };
  }, [selectedConversation?.id]);

  if (!selectedConversation) {
    return (
      <div className="flex-1 flex items-center justify-center text-gray-500 bg-gray-50">
        Select a conversation to start chatting
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen w-full">
      <ChatHeader windowStatus={windowStatus} conversation={selectedConversation} />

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

        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${
              msg.direction?.toLowerCase() === "outbound"
                ? "justify-end"
                : "justify-start"
            }`}
          >
            <div
              className={`max-w-md rounded-xl px-4 py-3 shadow ${
                msg.direction?.toLowerCase() === "outbound"
                  ? "bg-[#d9fdd3]"
                  : "bg-white"
              }`}
            >
              {msg.type?.toLowerCase() === "text" && (
                <p className="text-gray-800">{msg.content}</p>
              )}

              {msg.type?.toLowerCase() === "template" && (
                <>
                  <p className="text-green-700 text-xs font-semibold uppercase">
                    Template
                  </p>
                  <p className="font-semibold mt-1">{msg.content}</p>
                </>
              )}

              {msg.type?.toLowerCase() === "image" && (
                <>
                  <img
                    src={msg.mediaUrl}
                    className="rounded-lg mb-2 max-h-72"
                  />
                  {msg.caption && <p>{msg.caption}</p>}
                </>
              )}

              {msg.type?.toLowerCase() === "document" && (
                <a
                  href={msg.mediaUrl}
                  className="flex items-center gap-2"
                >
                  <FileText size={22} />
                  {msg.fileName}
                </a>
              )}

              {msg.type?.toLowerCase() === "audio" && (
                <div className="flex items-center gap-3">
                  <Mic />
                  Voice Message
                </div>
              )}

              {msg.type?.toLowerCase() === "video" && (
                <div className="flex items-center gap-2">
                  <Play />
                  Video
                </div>
              )}

              <div className="flex justify-end items-center gap-1 mt-2">
                <span className="text-xs text-gray-500">
                  {msg.timestamp
                    ? new Date(msg.timestamp).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })
                    : ""}
                </span>

                {msg.direction?.toLowerCase() === "outbound" && (
                  <>
                    {msg.status?.toLowerCase() === "sent" && <Check size={14} />}

                    {msg.status?.toLowerCase() === "delivered" && (
                      <CheckCheck
                        size={14}
                        className="text-gray-500"
                      />
                    )}

                    {msg.status?.toLowerCase() === "read" && (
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
      <ChatFooter windowStatus={windowStatus}
        conversationId={selectedConversation?.id}
        windowExpired={windowStatus}
        onMessageSent={() => {
          if (selectedConversation?.id) {
            api
              .get(`/Message/${selectedConversation.id}`)
              .then((res) => setMessages(res.data.data ?? []))
              .catch((err) => console.log(err));
          }
        }}
      />
    </div>
  );
}
