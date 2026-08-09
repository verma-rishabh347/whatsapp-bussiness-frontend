import { X } from "lucide-react";

export default function Recipients({
  recipients,
  onRemove,
  onClear,
  onNext,
}) {
  return (
    <div className="w-96 max-w-md rounded-3xl mr-13 mt-10 border border-gray-200 bg-white shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between border-b px-4 py-4">
        <h2 className="text-xl font-bold text-gray-800">
          Recipients
        </h2>

        <div className="rounded-full bg-emerald-100 px-3 py-1  font-semibold text-emerald-700">
          {recipients.length}
        </div>
      </div>

      {/* List */}
      <div className=" space-y-4 overflow-y-auto p-6">
        {recipients.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between rounded-2xl border border-gray-200 px-5 py-3"
          >
            <div className="flex items-center gap-3">
              <span className=" font-medium text-gray-800">
                {item.name}
              </span>

        
                <span className="rounded-full bg-yellow-100 px-4 py-1 text-sm font-semibold text-amber-700">
                  {item.mobile}
                </span>
        
            </div>

            <button
              onClick={() => onRemove(item.id)}
              className="text-gray-500 transition hover:text-red-500"
            >
              <X size={18} />
            </button>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="border-t px-6 py-6">
        <div className="flex justify-end" >
          <button
          onClick={onClear}
          className="mb-6 border pl-4 pb-1 pt-1 rounded-2xl flex justify-end  pr-4 font-semibold text-gray-800 hover:text-red-500"
        >
          Clear all
        </button>

        </div>
        

        <button
          onClick={onNext}
          className="w-full rounded-2xl bg-emerald-600 py-3  font-semibold text-white transition hover:bg-emerald-700"
        >
          Next: choose template →
        </button>

        <p className="mt-5 text-center text-sm text-gray-500">
          Only opted-in contacts can be messaged.
        </p>
      </div>
    </div>
  );
}