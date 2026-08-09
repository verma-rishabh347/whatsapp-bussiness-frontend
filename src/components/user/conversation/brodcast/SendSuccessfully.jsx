import { CheckCircle2 } from "lucide-react";

export default function SendSuccessfully({
  totalMessages = 9,
  onViewLogs,
  onStartAgain,
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-6">
      <div className="w-full max-w-5xl rounded-3xl bg-white py-16 shadow-lg">

        {/* Icon */}
        <div className="flex justify-center">
          <div className="flex h-28 w-28 items-center justify-center rounded-full bg-green-100">
            <CheckCircle2
              size={80}
              className="text-green-600"
              strokeWidth={2.5}
            />
          </div>
        </div>

        {/* Title */}
        <h1 className="mt-8 text-center text-5xl font-bold text-gray-800">
          Message sent!
        </h1>

        {/* Description */}
        <p className="mt-4 text-center text-2xl text-gray-500">
          <span className="font-semibold text-gray-700">
            {totalMessages}
          </span>{" "}
          message(s) queued via WhatsApp Cloud API and written to the logs.
        </p>

        {/* Buttons */}
        <div className="mt-12 flex flex-wrap justify-center gap-6">

          <button
            onClick={onViewLogs}
            className="rounded-2xl bg-emerald-600 px-10 py-4 text-xl font-semibold text-white transition hover:bg-emerald-700"
          >
            View message logs →
          </button>

          <button
            onClick={onStartAgain}
            className="rounded-2xl border border-gray-300 bg-white px-10 py-4 text-xl font-semibold text-gray-800 transition hover:bg-gray-100"
          >
            Start another send
          </button>

        </div>

      </div>
    </div>
  );
}