import {
  Phone,
  MessagesSquare,
  Send,
  Inbox,
  Activity,
  RefreshCw,
} from "lucide-react";
import DashboardCard from "../../../cards/user/DashboardCard";
import RecentActivity from "./RecentActivity";
import { useEffect, useState } from "react";
import api from "../../../api/axios";
import QuickActions from "./QuickActions";


export default function Dashboard() {
  const [dashboard, setDashboard] = useState({
  customerNumbers: 0,
  conversationsToday: 0,
  messagesSentToday: 0,
  messagesReceivedToday: 0,
});

const [loading, setLoading] = useState(false);
const getDashboard = async () => {
  try {
    setLoading(true);

    const res = await api.get("/UserDashboard");

    console.log(res.data);

    setDashboard(res.data.data);
  } catch (err) {
    console.log(err);
  } finally {
    setLoading(false);
  }
};
useEffect(() => {
  getDashboard();
}, []);
  return (
    <div className="bg-[#f5f7f8] min-h-screen p-8">

      {/* Header */}

      <div className="flex justify-between items-start mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Dashboard
          </h1>

          <p className="text-gray-500 mt-1">
            Overview of all connected WhatsApp numbers
          </p>
        </div>

       <button
  onClick={getDashboard}
  className="flex items-center gap-2 border border-green-600
  text-green-600 px-5 py-2 rounded-xl
  hover:bg-green-600 hover:text-white transition"
>
  <RefreshCw size={18} />
  Refresh
</button>
      </div>

      {/* Cards */}

      <div className="grid grid-cols-4 gap-5 mb-8">

        <DashboardCard
  title="Customers Numbers"
  value={dashboard.customerNumbers}
  icon={<Phone />}
  color="bg-green-100 text-green-700"
/>

<DashboardCard
  title="Conversations Today"
  value={dashboard.conversationsToday}
  icon={<MessagesSquare />}
  color="bg-blue-100 text-blue-700"
/>

<DashboardCard
  title="Messages Sent Today"
  value={dashboard.messagesSentToday}
  icon={<Send />}
  color="bg-green-100 text-green-700"
/>

<DashboardCard
  title="Messages Received Today"
  value={dashboard.messagesReceivedToday}
  icon={<Inbox />}
  color="bg-orange-100 text-orange-700"
/>



       
      </div>

      <div> <QuickActions /></div>

      {/* Tables */}

      <div className=" mt-10 ">

        <RecentActivity />


      </div>

    </div>
  );
}