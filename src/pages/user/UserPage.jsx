
import { Outlet } from "react-router-dom";
import Sidebar from "../../components/user/leftsidebar/Sidebar";
import TopNavbar from "../../components/user/navbar/TopNavbar";

export default function UserPage() {
  return (
    <div className="flex min-h-screen bg-[#f5f7f8]">

      <Sidebar />

      <div className="flex w-full  flex-col">
        <TopNavbar/>


        <main className="w-full">
        <Outlet />
      </main>


      </div>

      

    </div>
  );
}
