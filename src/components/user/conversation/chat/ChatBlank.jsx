
import { MessageSquare } from "lucide-react";

export default function ChatBlank() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-[#f8fafc]">
      <div className="text-center max-w-md px-6">

        {/* Icon */}

        <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full bg-green-50">
          <MessageSquare
            size={58}
            className="text-[#22c55e]"
            strokeWidth={2}
          />
        </div>

        {/* Title */}

        <h2 className="mt-8 text-5xl font-semibold text-gray-700">
          WhatsApp for Business
        </h2>

        {/* Description */}

        <p className="mt-5 text-xl leading-8 text-gray-500">
          Select a conversation from the list to start messaging your
          customers.
        </p>
      </div>
    </div>
  );
}