import { RefreshCw } from "lucide-react";

export default function DashboardHeader({ onRefresh }) {
  return (
    <div className="flex items-start justify-between bg-white border-b border-gray-200 px-8 py-7">

      <div>

        <h1 className="text-4xl font-bold text-gray-900">
          Dashboard
        </h1>

        <p className="mt-2 text-xl text-gray-500">
          Overview of all connected WhatsApp numbers
        </p>

      </div>

      <button
        onClick={onRefresh}
        className="
          flex
          items-center
          gap-3
          rounded-xl
          border
          border-green-600
          px-6
          py-3
          text-green-700
          font-semibold
          hover:bg-green-50
          transition
        "
      >
        <RefreshCw size={22} />

        <span className="text-lg">
          Refresh
        </span>

      </button>

    </div>
  );
}