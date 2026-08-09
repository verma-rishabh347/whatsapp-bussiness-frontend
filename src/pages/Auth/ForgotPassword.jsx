import { ArrowLeft, ArrowRight, Loader2, Mail, RotateCcw } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../../api/axios";

export default function ForgotPassword() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);


    

  const handleContinue = async () => {
   


    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!email.trim()) {
  alert("Please enter your email.");
  return;
}

if (!emailRegex.test(email)) {
  alert("Please enter a valid email address.");
  return;
}


    try {
      setLoading(true);

     const response = await api.post("/user/forget-password", {
  userName: email.trim(),
  isRegisterOtp: false,
  isLoginOtp: false,
});

if (response.data?.succeeded) {
  navigate("/verifyotp", {
  state: {
    username: email.trim(),
    type: "forgot-password",
  },
});
} else {
  alert(response.data?.messages?.[0] || "Unable to send reset link.");
}
    } catch (error) {
  const message =
    error?.response?.data?.message ||
    error?.message ||
    "Something went wrong. Please try again.";

  alert(message);
} finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-xl p-8">

        {/* Icon */}
        <div className="flex justify-center">
          <div className="h-20 w-20 rounded-full bg-green-100 flex items-center justify-center">
            <RotateCcw className="text-green-600" size={34} />
          </div>
        </div>

        {/* Heading */}
        <div className="mt-6 text-center">
          <h1 className="text-3xl font-bold text-slate-900">
            Forgot Password?
          </h1>

          <p className="mt-2 text-slate-500">
            Enter your email to receive a password reset link.
          </p>
        </div>

        {/* Form */}
        <div className="mt-8">
          <label className="block text-xs font-semibold tracking-widest uppercase text-slate-500 mb-2">
            Email Address
          </label>

          <div className="relative">
            <Mail
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="email"
              placeholder="name@company.com"
              className="w-full rounded-xl border border-slate-300 bg-white py-3 pl-12 pr-4 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
               

 
            />
          </div>
        </div>

        {/* Button */}
        <button
          onClick={handleContinue}
          disabled={loading}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-green-600 to-green-500 py-3.5 text-lg font-semibold text-white transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? (
            <>
              <Loader2 size={20} className="animate-spin" />
              Sending...
            </>
          ) : (
            <>
              Send Reset Link
              <ArrowRight size={20} />
            </>
          )}
        </button>

        {/* Divider */}
        <div className="my-8 border-t border-slate-200"></div>

        {/* Back */}
        <button
          onClick={() => navigate("/signin")}
          className="mx-auto flex items-center gap-2 text-slate-600 hover:text-green-600 transition"
        >
          <ArrowLeft size={18} />
          Back to Sign In
        </button>

      </div>

    
      
    </div>
  );
}