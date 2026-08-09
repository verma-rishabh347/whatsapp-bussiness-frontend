import {
  Phone,
  MessageCircle,
  Send,
  Inbox,
  Activity,
  RefreshCw,
} from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    {
      id: 1,
      title: "Connected Numbers",
      value: 3,
      icon: Phone,
      color: "bg-green-100 text-green-600",
    },
    {
      id: 2,
      title: "Conversations Today",
      value: 0,
      icon: MessageCircle,
      color: "bg-blue-100 text-blue-600",
    },
    {
      id: 3,
      title: "Messages Sent Today",
      value: 10,
      icon: Send,
      color: "bg-purple-100 text-purple-600",
    },
    {
      id: 4,
      title: "Messages Received Today",
      value: 1,
      icon: Inbox,
      color: "bg-orange-100 text-orange-600",
    },
    {
      id: 5,
      title: "Active Conversations",
      value: 1,
      icon: Activity,
      color: "bg-red-100 text-red-600",
    },
  ];

  const recentActivity = [
    {
      time: "31m",
      number: "Code Donor",
      event: "Sent (template)",
      details: "TEMPLATE",
    },
    {
      time: "15:06",
      number: "Code Donor",
      event: "Sent (template)",
      details: "TEMPLATE",
    },
    {
      time: "14:26",
      number: "Code Donor",
      event: "Sent (template)",
      details: "TEMPLATE",
    },
    {
      time: "13:54",
      number: "Code Donor",
      event: "Sent (template)",
      details: "TEMPLATE",
    },
    {
      time: "12:41",
      number: "Code Donor",
      event: "Received (text)",
      details: "-",
    },
  ];

  const numberStats = [
    {
      id: 1,
      name: "Salon X",
      phone: "+917206706700",
      conversations: 22,
      today: 0,
      status: "Active",
    },
    {
      id: 2,
      name: "Code Donor",
      phone: "+918447415000",
      conversations: 32,
      today: 11,
      status: "Active",
    },
    {
      id: 3,
      name: "Rezewar",
      phone: "+919729014598",
      conversations: 0,
      today: 0,
      status: "Active",
    },
  ];

  return (
    <div className="flex-1 bg-gray-100 min-h-screen p-6">

      {/* Header */}

      <div className="flex items-start justify-between mb-6">

        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Dashboard
          </h1>

          <p className="text-gray-500 mt-1">
            Overview of all connected WhatsApp numbers
          </p>
        </div>

        <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-green-600 text-green-600 hover:bg-green-50">
          <RefreshCw size={18} />
          Refresh
        </button>

      </div>

      {/* Stats */}

      <div className="grid grid-cols-5 gap-5">

        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-sm border p-5"
            >
              <div className="flex justify-between">

                <div>

                  <p className="uppercase text-xs font-semibold tracking-wide text-gray-500">
                    {item.title}
                  </p>

                  <h2 className="text-4xl font-bold mt-4">
                    {item.value}
                  </h2>

                </div>

                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.color}`}
                >
                  <Icon size={20} />
                </div>

              </div>

            </div>
          );
        })}

      </div>

      {/* Tables */}

      <div className="grid grid-cols-2 gap-6 mt-6">

        {/* Recent Activity */}

        <div className="bg-white rounded-2xl border p-5">

          <h2 className="text-xl font-semibold mb-5">
            Recent Activity
          </h2>

          <table className="w-full">

            <thead>

              <tr className="border-b text-left text-gray-500">

                <th className="pb-3">TIME</th>

                <th className="pb-3">NUMBER</th>

                <th className="pb-3">EVENT</th>

                <th className="pb-3">DETAILS</th>

              </tr>

            </thead>

            <tbody>

              {recentActivity.map((item, index) => (
                <tr key={index} className="border-b">

                  <td className="py-3">{item.time}</td>

                  <td className="py-3 font-semibold">
                    {item.number}
                  </td>

                  <td className="py-3">{item.event}</td>

                  <td className="py-3">
                    {item.details}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

        {/* Number Stats */}

        <div className="bg-white rounded-2xl border p-5">

          <h2 className="text-xl font-semibold mb-5">
            Per-number Stats
          </h2>

          <table className="w-full">

            <thead>

              <tr className="border-b text-left text-gray-500">

                <th className="pb-3">DISPLAY NAME</th>

                <th className="pb-3">PHONE</th>

                <th className="pb-3">CONV.</th>

                <th className="pb-3">TODAY</th>

                <th className="pb-3">STATUS</th>

              </tr>

            </thead>

            <tbody>

              {numberStats.map((item) => (
                <tr key={item.id} className="border-b">

                  <td className="py-3 font-semibold">
                    {item.name}
                  </td>

                  <td className="py-3">
                    {item.phone}
                  </td>

                  <td className="py-3">
                    {item.conversations}
                  </td>

                  <td className="py-3">
                    {item.today}
                  </td>

                  <td className="py-3">

                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                      {item.status}
                    </span>

                  </td>

                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}