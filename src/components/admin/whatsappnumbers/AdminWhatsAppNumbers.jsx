import { MoreVertical } from "lucide-react";

export default function AdminWhatsAppNumbers() {
  const contacts = [
    {
      id: 1,
      name: "Jane Doe",
      phone: "+1 (555) 012-3456",
      avatar: "JD",
      avatarColor: "bg-green-600",
      tags: [
        { name: "VIP", color: "bg-green-900 text-green-300" },
        { name: "LOYAL", color: "bg-blue-900 text-blue-300" },
      ],
      lastInteraction: "Today, 2:45 PM",
      status: "Active",
    },
    {
      id: 2,
      name: "Marcus Smith",
      phone: "+44 20 7946 0958",
      avatar: "MS",
      avatarColor: "bg-cyan-600",
      tags: [
        { name: "NEW LEAD", color: "bg-cyan-900 text-cyan-300" },
      ],
      lastInteraction: "Oct 24, 2023",
      status: "Inactive",
    }      
  ];

  const getStatusStyle = (status) => {
    switch (status) {
      case "Active":
        return "bg-green-900/40 text-green-400 border border-green-700";

      case "Inactive":
        return "bg-gray-700 text-gray-300 border border-gray-600";

      case "Pending":
        return "bg-blue-900/40 text-blue-300 border border-blue-700";

      case "Blocked":
        return "bg-red-900/40 text-red-300 border border-red-700";

      default:
        return "bg-gray-700 text-white";
    }
  };

  return (
    
    <>
    

   

    <div className="bg-white rounded-xl w-full  overflow-hidden ">

  <table className="w-full">

    <thead className="bg-gray-50 w-full border-b">

      <tr className="text-left text-gray-600 text-sm uppercase">

        <th className="px-6 py-4 font-semibold">
          Display Name
        </th>

        <th className="px-6 py-4 font-semibold">
          Phone Number
        </th>

        <th className="px-6 py-4 font-semibold">
          Last Activity
        </th>

        <th className="px-6 py-4 font-semibold">
          Status
        </th>

        <th className="px-6 py-4 text-center font-semibold">
          Actions
        </th>

      </tr>

    </thead>

    <tbody>

      {contacts.map((item) => (

        <tr
          key={item.id}
          className="border-b last:border-b-0 hover:bg-gray-50 transition"
        >

          {/* Display Name */}

          <td className="px-6 py-5">

            <div className="flex items-center gap-3">

              <div
                className={`w-11 h-11 rounded-full ${item.avatarColor}
                flex items-center justify-center
                text-white font-semibold`}
              >
                {item.avatar}
              </div>

              <div>

                <h3 className="font-semibold text-gray-800">
                  {item.name}
                </h3>

                <p className="text-xs text-gray-500">
                  WhatsApp Business
                </p>

              </div>

            </div>

          </td>

          {/* Phone */}

          <td className="px-6 py-5 text-gray-700 font-medium">
            {item.phone}
          </td>

          {/* Last Activity */}

          <td className="px-6 py-5 text-gray-500">
            {item.lastInteraction}
          </td>

          {/* Status */}
          

          <td className="px-6 py-5">

            <span
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-medium ${getStatusStyle(
                item.status
              )}`}
            >
              <span className="w-2 h-2 rounded-full bg-current"></span>

              {item.status}
            </span>

          </td>

          {/* Actions */}

          <td className="px-6 py-5 text-center">

            <button
              className="h-10 w-10 rounded-lg hover:bg-gray-100 flex items-center justify-center mx-auto"
            >
              <MoreVertical
                size={18}
                className="text-gray-500"
              />
            </button>

          </td>

        </tr>

      ))}

    </tbody>

  </table>

</div>


     </>
  );
}