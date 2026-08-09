import { Mail, Phone } from "lucide-react";

export default function ProfileCard({ user }) {
  return (
    <div className="rounded-l-2xl border p-8 h-full">
      <div className="flex flex-col items-center">
        <div className="w-28 h-28 rounded-full border-2 border-violet-500 bg-violet-500 text-white flex items-center justify-center text-4xl font-bold uppercase">
          {user?.firstName?.charAt(0) || "U"}
        </div>

        <h2 className="mt-5 text-3xl font-bold">
          {user?.firstName} {user?.lastName}
        </h2>

        <p className="mt-1 text-gray-500">
          Verified Business Partner
        </p>
      </div>

      <div className="mt-10 space-y-6">
        <div className="flex items-center gap-3">
          <Mail size={18} />
          <span>{user?.email}</span>
        </div>

        <div className="flex items-center gap-3">
          <Phone size={18} />
          <span>{user?.phoneNumber}</span>
        </div>
      </div>
    </div>
  );
}