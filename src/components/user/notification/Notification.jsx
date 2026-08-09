import { MessageCircle } from "lucide-react";
import { useEffect, useState } from "react";
import api from "../../../api/axios";

const notifications = [
  {
    id: 1,
    name: "Naveen Beniwal",
    phone: "+91 9416689587",
    message: "Hello sir, mujhe product ki details chahiye.",
    time: "2 min ago",
    unread: true,
  },
  {
    id: 2,
    name: "",
    phone: "+91 9255069950",
    message: "Order received successfully.",
    time: "15 min ago",
    unread: false,
  },
  {
    id: 3,
    name: "Rahul Sharma",
    phone: "+91 9996764284",
    message: "Payment done.",
    time: "1 hr ago",
    unread: true,
  },
];

export default function Notification() {

      const [data, setData] = useState([]);
  
    const [loading, setLoading] = useState(true);
  
  

  useEffect(() => {

    getRecentActivity();


  }, []);

   const getRecentActivity = async () => {

    try {

      const res = await api.get("/UserDashboard/RecentActivity");

      console.log(res.data);

      setData(res.data.data ?? []);

    } catch (err) {

      console.log(err);

    } finally {

      setLoading(false);

    }

  };

  if (loading) {

    return (

      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 text-center">

        Loading...

      </div>

    );

  }
  return (
    <div className="w-full max-w-5xl mx-auto p-6">

      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            Notifications
          </h1>
          <p className="text-sm text-gray-500">
            Latest WhatsApp messages
          </p>
        </div>

        <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm">
          Refresh
        </button>
      </div>

      <div className="space-y-3">
        {data.map((item, index) => (
  <div
    key={index}
    className="flex items-center justify-between bg-white border rounded-xl p-4 hover:shadow-md transition"
  >
    <div className="flex items-center gap-4">
      <div className="w-11 h-11 rounded-full bg-green-600 text-white flex items-center justify-center font-semibold">
        {item.number?.slice(-2)}
      </div>

      <div>
        <h2 className="font-semibold text-gray-800">
          {item.number}
        </h2>

        <p className="text-xs text-gray-500">
          {item.event}
        </p>

        <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
          <MessageCircle size={15} />
          <span>{item.details}</span>
        </div>
      </div>
    </div>

    <span className="text-xs text-gray-500">
      {new Date(item.time).toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      })}
    </span>
  </div>
))}
      </div>
    </div>
  );
}