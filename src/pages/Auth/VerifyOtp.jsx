import { Mail, Lock, ArrowRight } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLocation} from "react-router-dom";
import api from "../../api/axios";

export default function VerifyOtp() {
      const navigate = useNavigate();
      const [seconds, setSeconds] = useState(60);
      useEffect(() => {
  if (seconds <= 0) return;

  const timer = setInterval(() => {
    setSeconds((prev) => prev - 1);
  }, 1000);

  return () => clearInterval(timer);
}, [seconds]);
     
      const maskEmail = (email) => {
  if (!email) return "";

  const [name, domain] = email.split("@");

  return `${name.substring(0, 2)}***@${domain}`;
};
const location = useLocation();

const username = location.state?.username;
const type = location.state?.type;

 const handleContinue = async () => {
  if (otp.length !== 4) {
    alert("Please enter a valid 4-digit OTP");
    return;
  }

  try {
   const response = await api.post("/user/verify-otp", {
  otp: Number(otp),
  username,
});

// Backend se userId aa rahi hai
const userId = response.data?.data;


// Store userId
if (userId) {
  localStorage.setItem("userId", userId);
}
if (type === "signup") {
    navigate("/connectwhatsapp");
}
else if (type === "forgot-password") {
   navigate("/resetpassword", {
  state: {
    username,
  },
});
}
    const token = response.data?.data;

    if (token) {
      localStorage.setItem("token", token);
    }

  } catch (err) {
    alert(err.response?.data?.message || "Invalid OTP");
  }
};
  const [otp, setOtp] = useState("");

   useEffect(() => {

  if (!username) {

    navigate("/signup");

  }

}, [username, navigate]);

 

  return (
    <div className="min-h-screen  flex items-center justify-center px-4">

      {/* Background Glow */}

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96  rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96  rounded-full blur-[180px]" />
      </div>

      <div className="relative w-full max-w-md rounded-3xl border border-gray-800  p-8 shadow-2xl">

        {/* Icon */}

        <div className="flex justify-center">

          <div className="relative">

            <div className="w-20 h-20 rounded-full  flex items-center justify-center">
              <Mail className="text-green-500" size={34} />
            </div>

            <div className="absolute -bottom-1 -right-1 w-10 h-10 rounded-full bg-green-500 flex items-center justify-center border-4 border-[#17181d]">
              <Lock className="text-white" size={16} />
            </div>

          </div>

        </div>

        <h1 className="mt-8 text-center text-4xl font-bold ">
          Verify OTP
        </h1>

        <p className="mt-3 text-center ">
          Enter the 6-digit verification code sent to
        </p>

        <p className="text-center font-semibold mt-1">
  {maskEmail(username)}
</p>

        {/* OTP */}

        <div className="mt-8">
  <input
    type="text"
    value={otp}
    onChange={(e) => {
      const value = e.target.value.replace(/\D/g, "").slice(0, 4);
      setOtp(value);
    }}
    placeholder="Enter 4-digit OTP"
    maxLength={6}
    className="w-full h-14 rounded-xl border border-gray-700 px-4 text-center text-2xl font-semibold outline-none focus:border-green-500 focus:ring-2 focus:ring-green-500"
  />
</div>

        {/* Button */}

        <button
  disabled={otp.length !== 4}
  onClick={handleContinue}
  className="mt-8 w-full h-12 rounded-xl bg-green-600 hover:bg-green-700 transition text-white font-semibold flex justify-center items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
>
  Verify Account
  <ArrowRight size={18} />
</button>

        {/* Timer */}

        <div className="mt-10 text-center">

          <p className="text-xs tracking-widest uppercase text-gray-500">
            Resend code in
          </p>

          <p className="mt-2 text-3xl font-bold text-green-500">
  {String(Math.floor(seconds / 60)).padStart(2, "0")}:
  {String(seconds % 60).padStart(2, "0")}
</p>

        </div>

       

      </div>

    </div>
  );
}