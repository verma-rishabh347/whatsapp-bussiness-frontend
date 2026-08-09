import { useEffect, useState } from "react";
import api from "../../../api/axios";
import ProfileCard from "../../../cards/user/ProfileCard";
import IntegrationForm from "./IntegrationForm";

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const [whatsapp, setwhatsapp] = useState(null);

  useEffect(() => {
    getCurrentUser();
     getWhatsappNumber();
  }, []);

  const getCurrentUser = async () => {
    try {
      const res = await api.get("/User/current");
      setUser(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };
  const getWhatsappNumber = async () => {
    try {
      const resi = await api.get(`/WhatsappNumber`);
      setwhatsapp(resi.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen p-10">
      <h1 className="text-5xl font-bold">
        Configuration
      </h1>

      <p className="text-gray-400 mt-2 text-lg">
        Manage your profile and WhatsApp Business API credentials.
      </p>

      <div className="grid lg:grid-cols-3 mt-10">
        <ProfileCard user={user} />

        <div className="lg:col-span-2">
          <IntegrationForm data={whatsapp} />
        </div>
      </div>
    </div>
  );
}