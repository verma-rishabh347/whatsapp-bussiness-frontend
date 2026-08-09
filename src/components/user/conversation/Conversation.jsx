import { useState } from "react";
import ConversationSidebar from "./ConversationSidebar";
import ChatMessage from "./chat/ChatMessage";

const Conversation = () => {
  const [selectedConversation, setSelectedConversation] = useState(null);

  return (
    <div className="flex w-full h-screen">
      <ConversationSidebar
        selectedConversation={selectedConversation}
        setSelectedConversation={setSelectedConversation}
      />

      <ChatMessage
        selectedConversation={selectedConversation}
      />
    </div>
  );
};

export default Conversation;