import { ChevronDown } from "lucide-react";
import { useState } from "react";


export default function AdminTemplateHeader() {
    const [selectedNumber, setSelectedNumber] = useState("");

const numbers = [
  {
    id: 1,
    displayName: "Support",
    phone: "+91 9876543210",
  },
  {
    id: 2,
    displayName: "Sales",
    phone: "+91 9123456780",
  },
  {
    id: 3,
    displayName: "Marketing",
    phone: "+91 9988776655",
  },
];
  return (
    <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4 bg-white">
      {/* Left */}
      <div>
        <h2 className="text-xl font-semibold text-zinc-900">
          Message Templates
        </h2>

        <p className="text-sm text-zinc-500 mt-1">
          Select a WhatsApp number to view its templates.
        </p>
      </div>

      {/* Right */}
      <div className="relative">
        <select
          value={selectedNumber}
          onChange={(e) => setSelectedNumber(e.target.value)}
          className="appearance-none min-w-[280px] rounded-lg border border-zinc-300 bg-white py-2.5 pl-4 pr-10 text-sm font-medium text-zinc-800 outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
        >
          <option value="">Select WhatsApp Number</option>

          {numbers.map((number) => (
            <option key={number.id} value={number.id}>
              {number.displayName} ({number.phone})
            </option>
          ))}
        </select>

        <ChevronDown
          size={18}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none"
        />
      </div>
    </div>
  );
}