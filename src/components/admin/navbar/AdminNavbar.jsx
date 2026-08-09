import {
  Bell
} from "lucide-react";

export default function AdminNavbar() {
  return (
    <header className="h-19 w-full  border-b border-zinc-800 px-8 flex items-center justify-end">
      
 
      <div className="flex items-center gap-8">

       
        <button className="text-zinc-700  transition">
          <Bell size={24} />
        </button>

        <div className="h-12 w-px bg-zinc-700"></div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <h2 className=" font-semibold text-xl">
              Rishabh Verma
            </h2>

            <p className="text-zinc-400 text-sm font-semibold tracking-widest uppercase">
              Admin
            </p>
          </div>

          
        </div>

      </div>
    </header>
  );
}