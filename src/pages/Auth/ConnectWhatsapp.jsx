import { Eye, EyeOff, ArrowRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function ConnectWhatsapp() {
  const [showToken, setShowToken] = useState(false);
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  if (!userId) {
    navigate("/signup");
    return null;
  }

  const [form, setForm] = useState({
  wabaId: "",
  phoneNumberId: "",
  accessToken: "",
});

const [errors, setErrors] = useState({});

const validate = () => {
  const newErrors = {};

  if (!form.wabaId.trim()) {
    newErrors.wabaId = "WABA ID is required";
  } else if (!/^\d+$/.test(form.wabaId)) {
    newErrors.wabaId = "Only numbers are allowed";
  }

  if (!form.phoneNumberId.trim()) {
    newErrors.phoneNumberId = "Phone Number ID is required";
  } else if (!/^\d+$/.test(form.phoneNumberId)) {
    newErrors.phoneNumberId = "Only numbers are allowed";
  }

  if (!form.accessToken.trim()) {
    newErrors.accessToken = "Access Token is required";
  } else if (form.accessToken.length < 20) {
    newErrors.accessToken = "Invalid Access Token";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};


const handleContinue = async () => {
  if (!validate()) return;

  try {
    const response = await api.post("/WhatsappNumber", {
      phoneNumberId: form.phoneNumberId.trim(),
      accessToken: form.accessToken.trim(),
      wabaId: form.wabaId.trim(),
      userid: userId.trim(),
    });

    console.log(response.data);
    const token = response.data?.data;

    if (token) {
      localStorage.setItem("token", token);
      localStorage.removeItem("userId");
    }

    navigate("/user/dashboard");
  } catch (err) {
    alert(
      err.response?.data?.messages?.[0] ||
      err.response?.data?.message ||
      "Failed to connect WhatsApp"
    );
  }
};

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-5">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg border p-8">

        <h2 className="text-3xl font-bold text-gray-900">
          Connect WhatsApp
        </h2>

        <p className="text-gray-500 mt-2">
          Enter your Meta WhatsApp Business credentials.
        </p>

        <div className="mt-8 space-y-6">

          {/* WABA ID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              WABA ID
            </label>

            <input
  type="text"
  value={form.wabaId}
  onChange={(e) =>
    setForm({
      ...form,
      wabaId: e.target.value.replace(/\D/g, ""),
    })
  }
  placeholder="1033329249382594"
  className="mt-2 h-12 w-full rounded-xl border border-gray-300 px-4"
/>

{errors.wabaId && (
  <p className="mt-1 text-sm text-red-500">
    {errors.wabaId}
  </p>
)}
          </div>

          {/* Phone Number ID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Phone Number ID
            </label>

            <input
  type="text"
  value={form.phoneNumberId}
  onChange={(e) =>
    setForm({
      ...form,
      phoneNumberId: e.target.value.replace(/\D/g, ""),
    })
  }
  placeholder="1110114408860493"
  className="mt-2 h-12 w-full rounded-xl border border-gray-300 px-4"
/>

{errors.phoneNumberId && (
  <p className="mt-1 text-sm text-red-500">
    {errors.phoneNumberId}
  </p>
)}
          </div>

          {/* Access Token */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Access Token
            </label>

            <div className="relative">
             <div className="relative mt-2">
  <input
    type={showToken ? "text" : "password"}
    value={form.accessToken}
    onChange={(e) =>
      setForm({
        ...form,
        accessToken: e.target.value,
      })
    }
    placeholder="EAAGxxxxxxxxxxxxxxxx"
    className="h-12 w-full rounded-xl border border-gray-300 px-4 pr-12"
  />

  <button
  type="button"
  onClick={() => setShowToken(!showToken)}
  className="absolute right-4 top-3 text-gray-500"
>
  {showToken ? <EyeOff size={18} /> : <Eye size={18} />}
</button>
</div>

{errors.accessToken && (
  <p className="mt-1 text-sm text-red-500">
    {errors.accessToken}
  </p>
)}

              
            </div>
          </div>

        </div>

        <button
          onClick={handleContinue}
          className="mt-8 w-full h-12 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold flex items-center justify-center gap-2 transition"
        >
          Save & Continue
          <ArrowRight size={18} />
        </button>

      </div>
    </div>
  );
}