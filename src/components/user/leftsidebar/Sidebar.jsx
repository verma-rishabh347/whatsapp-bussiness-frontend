import {
  House,
  Phone,
  MessageSquare,
  FileText,
  BookOpen,
  ArrowRightLeft,
  LogOut,
 MessageCircle,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import api from "../../../api/axios";
import { useEffect, useState } from "react";

const menus = [
  {
    name: "Dashboard",
    path: "dashboard",
    icon: House,
  },
  {
    name: "Contact List",
    path: "contactlist",
    icon: House,
  },
  {
    name: "Contact Categories",
    path: "contactcategories",
    icon: House,
  },
  {
    name: "Templates",
    path: "template",
    icon: FileText,
  },
  {
    name: "Templates Catogery",
    path: "templatecatogery",
    icon: FileText,
  },
  
  {
    name: "Conversations",
    path: "conversations",
    icon: MessageSquare,
  },
  
   {
    name: "Broadcast",
    path: "broadcast",
    icon: FileText,
  },
];

export default function Sidebar() {
      const navigate = useNavigate();

  const handleContinue = () => {

    localStorage.removeItem("token");

    navigate("/signin");

  };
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
    <aside className="w-64 h-screen bg-white border-r flex flex-col">

      {/* Logo */}

      <div className="border-b p-6">

        <div className="flex items-center gap-4">

          <div className="h-12 w-12 rounded-xl bg-green-500 flex items-center justify-center">
    <MessageCircle className="text-white" size={22} />
</div>

          <div>

           <h1 className="font-bold text-2xl text-gray-900 leading-none">
    CdWhatsapp
</h1>

          </div>

        </div>

      </div>

      {/* Menu */}

      <div className="flex-1 px-3 py-5">

        {menus.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-xl px-5 py-3 mb-2

                ${
                  isActive
                    ? "bg-green-50 text-green-700 font-semibold"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={24} />

              <span className="text-lg">
                {item.name}
              </span>

            </NavLink>
          );
        })}

        

        

      </div>

      {/* Bottom */}

      <div className="border-t p-6">

        <p className="text-gray-500 text-sm">
    Signed in as
</p>

        <h3 className="font-semibold text-base mt-1 break-all">
     {user?.email} 
</h3>
<button  onClick={handleContinue} className="mt-5 flex items-center gap-2 text-red-600 hover:text-red-700">
    <LogOut size={20} />

    <span className="text-base font-medium">
        Logout
    </span>
</button>

      </div>

    </aside>
  );
}