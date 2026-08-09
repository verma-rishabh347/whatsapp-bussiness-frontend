import {
  Lock,
  Mail,
  ArrowRight,
  MessageCircle,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { jwtDecode } from "jwt-decode";



export default function SignInPage() {

  const [form, setForm] = useState({
  email: "",
  password: "",
});

const [errors, setErrors] = useState({});
const [loading, setLoading] = useState(false);
const validate = () => {
  const newErrors = {};

  // Email
  if (!form.email.trim()) {
    newErrors.email = "Email is required";
  } else if (
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)
  ) {
    newErrors.email = "Invalid email address";
  }

if (!form.password.trim()) {
  newErrors.password = "Password is required";
} 
  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};
      const navigate = useNavigate();

const handleContinue = async () => {
  if (!validate()) return;

  setLoading(true);

  try {
    const response = await api.post("/user/login", {
      code: form.email.trim().toLowerCase(),
      password: form.password,

    });

    const token = response.data.token;
    localStorage.setItem("token", token);

    const decoded = jwtDecode(token);
    console.log("Decoded Token:", decoded);

    
      navigate("/user/dashboard");
    
  } catch (err) {
    alert(
      err.response?.data?.messages?.[0] ||
      err.response?.data?.message ||
      "Login Failed"
    );
  } finally {
    setLoading(false);
  }
};

  const onforgot = ()=>
  {
    navigate("/forgotpassword")
  }

  const handleChange = () => {

    navigate("/signup");

  };

  return (
    <div className="min-h-screen  flex items-center justify-center px-4">

      {/* Background Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-0 h-80 w-80 rounded-full not-first:not-last:blur-[140px]" />
        <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full  blur-[180px]" />
      </div>

      <div className="relative w-full max-w-md rounded-3xl border border-gray-800  backdrop-blur p-8 shadow-2xl">

        {/* Logo */}

        <div className="flex justify-center">

          <div className="h-16 w-16 rounded-2xl bg-green-600 flex items-center justify-center">

            <MessageCircle size={30} className="text-white" />

          </div>

        </div>

        <h1 className="mt-6 text-center text-4xl font-bold ">
          Welcome Back
        </h1>

        <p className="mt-2 text-center text-gray-400">
          Sign in to your WhatsApp Business account
        </p>

        {/* Email */}

        <div className="mt-8">

          <label className="text-sm font-medium ">
            Email Address
          </label>

          <div className="mt-2 flex items-center rounded-xl border border-gray-700 px-4">

            <Mail size={18} className="text-gray-500" />

            <input
  type="email"
  value={form.email}
  onChange={(e) =>
    setForm({
      ...form,
      email: e.target.value.toLowerCase(),
    })
  }
  placeholder="name@company.com"
  className="h-12 flex-1 bg-transparent px-3 outline-none placeholder:text-gray-500"
/>



          </div>
          {errors.email && (
  <p className="mt-1 text-sm text-red-500">
    {errors.email}
  </p>
)}

        </div>

        {/* Password */}

        <div className="mt-5">

          <div className="flex justify-between">

            <label className="text-sm font-medium ">
              Password
            </label>

            <button onClick={onforgot} className="text-sm text-green-500 hover:underline">
              Forgot Password?
            </button>

          </div>

          <div className="mt-2 flex items-center rounded-xl border border-gray-700  px-4">

            <Lock size={18} className="" />

            <input
  type="password"
  value={form.password}
  onChange={(e) =>
    setForm({
      ...form,
      password: e.target.value,
    })
  }
  placeholder="••••••••"
  className="h-12 flex-1 bg-transparent px-3 outline-none"
/>



          </div>

{errors.password && (
  <p className="mt-1 text-sm text-red-500">
    {errors.password}
  </p>
)}
        </div>

        {/* Button */}

        <button
  onClick={handleContinue}
  disabled={loading}
  className="mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-green-600 text-white font-semibold hover:bg-green-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
>
  {loading ? "Signing In..." : "Sign In"}
  {!loading && <ArrowRight size={18} />}
</button>

        {/* Divider */}

        <div className="my-7 flex items-center">

          <div className="h-px flex-1 bg-gray-700" />

          <span className="px-3 text-xs text-gray-500">
            OR
          </span>

          <div className="h-px flex-1 bg-gray-700" />

        </div>

        {/* Google */}

        <button className="h-12 w-full rounded-xl border border-gray-700 bg-[#111216] text-white hover:bg-[#1b1d22] transition">

          Continue with Google

        </button>

        {/* Footer */}

        <p className="mt-8 text-center text-sm text-gray-500">

          Don't have an account?

          <button onClick={handleChange} className="ml-2 cursor-pointer text-green-500 font-semibold hover:underline">

            Sign Up

          </button>

        </p>

      </div>

    </div>
  );
}