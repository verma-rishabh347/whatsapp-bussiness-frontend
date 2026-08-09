export default function ConversationCard({
  avatar,
  name,
  last,
  date,
  unread,
  color,
}) {
  return (
    <div
      className="flex items-center justify-between
      px-5 py-5 border-b cursor-pointer
      hover:bg-green-50 transition"
    >
      <div className="flex gap-4">

        <div
          className={`h-16 w-16 rounded-full ${color}
          text-white flex items-center justify-center
          text-3xl font-bold`}
        >
          {avatar}
        </div>

        <div>

          <h2 className="font-semibold text-xl">
            {name}
          </h2>

          <p className="text-gray-500 mt-1">
            {last}
          </p>

        </div>

      </div>

      <div className="text-right">

        <p className="text-gray-500">
          {date}
        </p>

        {unread > 0 && (
          <div
            className="mt-2 h-7 w-7 rounded-full
            bg-green-500 text-white text-sm
            flex items-center justify-center ml-auto"
          >
            {unread}
          </div>
        )}

      </div>

    </div>
  );
}