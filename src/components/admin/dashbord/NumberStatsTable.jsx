import { Circle } from "lucide-react";

export default function NumberStatsTable({ numbers }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-5">

      <h2 className="text-xl font-semibold text-gray-800 mb-5">
        Per-number Statistics
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>

            <tr className="border-b">

              <th className="pb-3 text-left text-sm font-semibold uppercase text-gray-500">
                Display Name
              </th>

              <th className="pb-3 text-left text-sm font-semibold uppercase text-gray-500">
                Phone Number
              </th>

              <th className="pb-3 text-center text-sm font-semibold uppercase text-gray-500">
                Conversations
              </th>

              <th className="pb-3 text-center text-sm font-semibold uppercase text-gray-500">
                Today
              </th>

              <th className="pb-3 text-center text-sm font-semibold uppercase text-gray-500">
                Status
              </th>

            </tr>

          </thead>

          <tbody>

            {numbers.length === 0 ? (

              <tr>

                <td
                  colSpan={5}
                  className="py-10 text-center text-gray-500"
                >
                  No numbers found.
                </td>

              </tr>

            ) : (

              numbers.map((item) => (

                <tr
                  key={item.id}
                  className="border-b last:border-0 hover:bg-gray-50 transition"
                >

                  {/* Display Name */}

                  <td className="py-4">

                    <div>

                      <p className="font-semibold text-gray-800">
                        {item.name}
                      </p>

                      <p className="text-xs text-gray-500">
                        {item.phoneNumberId}
                      </p>

                    </div>

                  </td>

                  {/* Phone */}

                  <td className="py-4 text-gray-700">
                    {item.phone}
                  </td>

                  {/* Conversations */}

                  <td className="py-4 text-center font-semibold">
                    {item.conversations}
                  </td>

                  {/* Today */}

                  <td className="py-4 text-center">
                    {item.today}
                  </td>

                  {/* Status */}

                  <td className="py-4">

                    <div className="flex justify-center">

                      <span
                        className={`flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold
                        ${
                          item.status === "Active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        <Circle
                          size={8}
                          fill="currentColor"
                        />

                        {item.status}

                      </span>

                    </div>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}