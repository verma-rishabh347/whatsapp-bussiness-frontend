import { useEffect, useMemo, useState } from "react";
import { Search, SquarePen } from "lucide-react";
import api from "../../../api/axios";
import ConversationItem from "./ConversationItem";
import AddConversation from "./AddConversation";


export default function ConversationSidebar({
  selectedConversation,
  setSelectedConversation,
}) {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddConversation, setShowAddConversation] = useState(false);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getConversations();
  }, []);

  const getConversations = async () => {
    setLoading(true);
    try {
      const res = await api.get("/Conversation");

      console.log(res.data);

  
      setConversations(res.data.data);

    } catch (err) {
      console.log(err);
      console.log(err.response);
    } finally {
      setLoading(false);
    }
  };

  const filteredConversations = useMemo(() => {
    const keyword = search.trim().toLowerCase();
    if (!keyword) return conversations;

    return conversations.filter((item) =>
      (item.customerName || "").toLowerCase().includes(keyword) ||
      (item.customerPhone || "").includes(keyword)
    );
  }, [conversations, search]);

  if (loading) {
    return (
      <div className="w-[400px] flex justify-center items-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="relative w-[400px] bg-white border-r border-gray-200 flex flex-col">

      {/* Search */}
      <div className="p-5 space-y-5">
        <div className="flex gap-4">
          <div className="flex-1">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search conversations"
              className="w-full h-13 rounded-2xl border px-4 outline-none focus:ring-2 focus:ring-teal-500"
            />
          </div>

         <button
  onClick={() => setShowAddConversation(!showAddConversation)}
  className="w-16 rounded-2xl border flex justify-center items-center hover:bg-gray-100"
>
  <SquarePen size={28} />
</button>

<AddConversation
  open={showAddConversation}
  onClose={() => setShowAddConversation(false)}
  refreshConversations={getConversations}
/>
        </div>

       
      </div>

      {/* Conversation List */}
      <div className="overflow-y-auto flex-1">
        {filteredConversations.map((item) => (
          <ConversationItem
            key={`${item.whatsAppNumberId}-${item.customerPhone}`}
            item={item}
            selected={
              selectedConversation?.customerPhone === item.customerPhone
            }
            onClick={() => {
  console.log(item);
  setSelectedConversation(item);
}}
          />
        ))}
      </div>
    </div>
  );
}