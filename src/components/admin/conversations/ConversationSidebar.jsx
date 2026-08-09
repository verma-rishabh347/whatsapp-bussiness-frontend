import { Search, SquarePen, ChevronDown } from "lucide-react";

const conversations = [
  {
    id: 1,
    name: "+918816033397",
    message: "📋 Template",
    time: "31m",
    avatar: "+",
    color: "bg-teal-700",
  },
  {
    id: 2,
    name: "Naveen Beniwal",
    message: "📋 Template",
    time: "13:54",
    avatar: "N",
    color: "bg-cyan-500",
  },
  {
    id: 3,
    name: "PHANTOM",
    message: ".",
    time: "10:20",
    avatar: "P",
    color: "bg-red-500",
  },
];

const filters = ["All", "Unread", "Active", "Archived"];

export default function ConversationSidebar() {
  return (
    <div className="w-96 bg-white border-r  flex flex-col">

      {/* Number Dropdown */}

      <div className="p-4 border-b bg-gray-50">

        <button className="w-full h-14 rounded-xl border bg-white px-5 flex items-center justify-between hover:border-green-500">

          <span className="text-xl font-medium">
            Code Donor
          </span>

          <ChevronDown size={20} />

        </button>

        {/* Search */}

        <div className="flex gap-3 mt-4">

          <div className="relative flex-1">

            <Search
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              placeholder="Search conversations"
              className="w-full h-12 rounded-xl border pl-12 pr-4 outline-none focus:border-green-500"
            />

          </div>

          <button className="w-14 h-12 rounded-xl border flex items-center justify-center hover:bg-gray-100">

            <SquarePen size={20} />

          </button>

        </div>

        {/* Filters */}

        <div className="flex overflow-x-auto gap-3 mt-4">

          {filters.map((item, index) => (

            <button
              key={item}
              className={`px-6 h-10 rounded-full border mb-3 mt-2 font-medium transition
              ${
                index === 0
                  ? "bg-teal-600 text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {item}
            </button>

          ))}

        </div>

      </div>

      {/* Conversations */}

      <div className="flex-1 overflow-y-auto">

        {conversations.map((item) => (

          <div
            key={item.id}
            className="flex justify-between items-start px-3 py-2  hover:bg-gray-50 cursor-pointer"
          >

            <div className="flex gap-4">

              <div
                className={`w-13 h-13 rounded-full ${item.color}
                flex items-center justify-center
                text-white text-2xl font-semibold`}
              >
                {item.avatar}
              </div>

              <div>

                <h3 className="text-xl font-semibold text-gray-800">
                  {item.name}
                </h3>

                <p className="text-gray-500 mt-1">
                  {item.message}
                </p>

              </div>

            </div>

            <span className="text-gray-500 text-lg">
              {item.time}
            </span>

          </div>

        ))}

      </div>

    </div>
  );
}