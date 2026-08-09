import {
  Search,
  Bell,
  CircleHelp,
} from "lucide-react";
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import api from "../../../api/axios";

export default function TopNavbar() {
  const [user, setUser] = useState(null);

useEffect(() => {
  getCurrentUser();
}, []);

const getCurrentUser = async () => {
  try {
    const res = await api.get("/User/current");
    setUser(res.data.data);
  } catch (err) {
    console.log(err);
  }
};


  return (
    <header className="w-full h-20  border-b border-[#25252d] flex items-center justify-between px-6">
      {/* Left Side */}
      <div className="relative w-[340px]">
        
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-7">
        {/* Notification */}
        <NavLink to={"notification"}  className="relative  hover:text-white transition">
          <Bell size={22} />

          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-violet-500 border-2 border-[#0f0f13]" />
        </NavLink>

        {/* Help */}
        <NavLink to={"setupguide"} className=" transition">
          <CircleHelp size={22} />
        </NavLink>

        {/* Divider */}
        <div className="w-px h-10 bg-[#2a2a32]" />

        {/* Profile */}
        <NavLink to="userprofile"  className="flex items-center gap-3 cursor-pointer">
          <div className="text-right">
           <h4 className="text-sm font-semibold">
  {user?.firstName} {user?.lastName}
</h4>

          </div>

          
        </NavLink>
      </div>
    </header>
  );
}