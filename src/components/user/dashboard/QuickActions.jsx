import { Send, List, Square } from "lucide-react";
import { Link } from "react-router-dom";

const steps = [
  {
    bold: "Search",
    text: "contacts by category, name or occasion",
  },
  {
    bold: "Tick",
    text: "contacts into the recipient basket",
  },
  {
    bold: "Pick",
    text: "an approved template",
  },
  {
    bold: "Preview",
    text: "each personalized message (variables filled per contact)",
  },
  {
    bold: "Send",
    text: "every recipient is written to the logs with live status",
  },
];

export default function QuickActions() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
      {/* Quick Actions */}
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-8 py-6">
          <h2 className="text-3xl font-bold text-slate-800">
            Quick actions
          </h2>
        </div>

        <div className="space-y-5 p-8">
          <Link  to="/user/broadcast" className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-teal-700 text-xl font-semibold text-white transition hover:bg-teal-800">
            <Send size={20} fill="white" />
            Start a new send
          </Link>

          <Link to={"/user/contactlist"} className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl border border-gray-300 bg-white text-xl font-semibold text-slate-800 transition hover:bg-gray-50">
            <List size={20} />
            Add / manage contacts
          </Link>

          <Link to={"/user/template"} className="flex h-14 w-full items-center justify-center gap-3 rounded-2xl border border-gray-300 bg-white text-xl font-semibold text-slate-800 transition hover:bg-gray-50">
            <Square size={18} />
            Manage templates
          </Link>
        </div>
      </div>

      {/* Send Flow */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 px-8 py-6">
          <h2 className="text-3xl font-bold text-slate-800">
            How to Brodcast A Message
          </h2>
        </div>

        <div className="px-8 py-7">
          <ol className="space-y-4 text-slate-600">
            {steps.map((step, index) => (
              <li key={index} className="flex">
                <span className="mr-2 w-7  text-slate-700">
                  {index + 1}.
                </span>

                <span>
                  <span className="font-bold text-slate-800">
                    {step.bold}
                  </span>{" "}
                  {step.text}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}