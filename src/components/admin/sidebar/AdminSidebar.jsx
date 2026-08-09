import {
  LayoutDashboard,
  Phone,
  MessageSquare,
  FileText,
  BookOpen,
  ToggleLeft,
  LogOut,
  MessageCircle,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const menus = [
  {
    name: "Dashboard",
    path: "admindashboard",
    icon: LayoutDashboard,
  },
  {
    name: "WhatsApp Numbers",
    path: "adminwhatsappnumbers",
    icon: Phone,
  },
  {
    name: "Conversations",
    path: "adminconverstation",
    icon: MessageSquare,
  },
  {
    name: "Templates",
    path: "admintemplate",
    icon: FileText,
  }
];

export default function AdminSidebar() {
  return (
    <aside className="w-67    h-screen bg-white border-r flex flex-col">

      {/* Logo */}

      <div className="border-b px-8 py-3">

        <div className="flex items-center gap-4">

          <div className="h-13 w-15 rounded-2xl bg-green-500 flex items-center justify-center">

            <MessageCircle
              size={16}
              className="text-white"
            />

          </div>

          <div>

            <h1 className="text-xl font-bold text-gray-900">
              CdWhatsapp
            </h1>

            

          </div>

        </div>

      </div>

      {/* Menu */}

      <div className="flex-1 px-4 py-6">

        {menus.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-5 px-6 py-4 rounded-2xl mb-2 transition

                ${
                  isActive
                    ? "bg-green-50 text-teal-700 font-semibold"
                    : "text-gray-600 hover:bg-gray-100"
                }`
              }
            >
              <Icon size={15} />

              <span className="text-ls">
                {item.name}
              </span>

            </NavLink>
          );
        })}


      </div>

      {/* Bottom */}

      <div className="border-t px-8 py-2">

        <p className="text-gray-500 text-lg">
          Signed in as
        </p>

        <h3 className="text-ls mt-2 break-all">
          vikas@codedonor.in
        </h3>

        <button
          className="
          mt-8
          flex
          items-center
          gap-3
          text-red-600
          hover:text-red-700"
        >

          <LogOut size={22} />

          <span className="text-xl font-semibold">
            Logout
          </span>

        </button>

      </div>

    </aside>
  );
}