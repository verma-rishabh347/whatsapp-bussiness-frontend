import {
  Lock,
  Eye,
  EyeOff,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../../api/axios";

export default function ResetPassword() {
  const navigate = useNavigate();
  const location = useLocation();

const username = location.state?.username || "";


  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] = useState(false);

  const handleResetPassword = async () => {
    if (!password || !confirmPassword) {
      alert("Please fill all fields.");
      return;
    }

    if (password.length < 8) {
      alert("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/user/reset-password", {
        Email:username,
        NewPassword:password,
      });

      alert("Password changed successfully.");

      localStorage.removeItem("userId");

      navigate("/signin");
    } catch (err) {
      alert(
        err.response?.data?.messages?.[0] ||
          err.response?.data?.message ||
          "Unable to reset password."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200 p-8">

        <div className="flex justify-center">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
            <CheckCircle2 className="text-green-600" size={34} />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-center mt-6">
          Reset Password
        </h1>

        <p className="text-center text-slate-500 mt-2">
          Create a strong password for your account.
        </p>

        {/* Password */}

        <div className="mt-8">

          <label className="text-sm font-medium">
            New Password
          </label>

          <div className="relative mt-2">

            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter new password"
              className="w-full rounded-xl border border-slate-300 py-3 pl-12 pr-12 outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100"
            />

            <button
              type="button"
              onClick={() =>
                setShowPassword(!showPassword)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2"
            >
              {showPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>

          </div>

        </div>

        {/* Confirm Password */}

        <div className="mt-5">

          <label className="text-sm font-medium">
            Confirm Password
          </label>

          <div className="relative mt-2">

            <Lock
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type={
                showConfirmPassword ? "text" : "password"
              }
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              placeholder="Confirm password"
              className="w-full rounded-xl border border-slate-300 py-3 pl-12 pr-12 outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100"
            />

            <button
              type="button"
              onClick={() =>
                setShowConfirmPassword(
                  !showConfirmPassword
                )
              }
              className="absolute right-4 top-1/2 -translate-y-1/2"
            >
              {showConfirmPassword ? (
                <EyeOff size={20} />
              ) : (
                <Eye size={20} />
              )}
            </button>

          </div>

        </div>

        <button
          onClick={handleResetPassword}
          disabled={loading}
          className="w-full mt-8 h-12 rounded-xl bg-green-600 hover:bg-green-700 text-white font-semibold transition disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <Loader2
                className="animate-spin"
                size={18}
              />
              Updating...
            </>
          ) : (
            "Update Password"
          )}
        </button>

      </div>
    </div>
  );
}