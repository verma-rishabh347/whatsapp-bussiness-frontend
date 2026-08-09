import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function ChangePassword() {
    const nav=useNavigate();
    const validate = () => {
  const newErrors = {};

  // Old Password
  if (!form.oldPassword.trim()) {
    newErrors.oldPassword = "Old password is required";
  }

  // New Password
  if (!form.newPassword.trim()) {
    newErrors.newPassword = "New password is required";
  } else if (
    !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&]).{8,30}$/.test(
      form.newPassword
    )
  ) {
    newErrors.newPassword =
      "Password must be 8-30 characters and contain uppercase, lowercase, number and special character";
  }

  // Confirm Password
  if (!form.confirmPassword.trim()) {
    newErrors.confirmPassword = "Confirm password is required";
  } else if (form.confirmPassword !== form.newPassword) {
    newErrors.confirmPassword = "Passwords do not match";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};
    const onnextpage = () =>
    {
        nav("/user/dashboard")
    }
    const [form, setForm] = useState({
  oldPassword: "",
  newPassword: "",
  confirmPassword: "",
});

const [errors, setErrors] = useState({});

const [showPassword, setShowPassword] = useState({
  old: false,
  new: false,
  confirm: false,
});

    const getdata = async () => {
  if (!validate()) return;

  try {
    await api.post("/user/change-password", {
      oldPassword: form.oldPassword,
      newPassword: form.newPassword,
    });

    nav("/user/dashboard");
  } catch (err) {
    console.log(err);
    alert(
      err.response?.data?.messages?.[0] ||
      err.response?.data?.message ||
      "Failed to change password"
    );
  }
};

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-lg rounded-2xl bg-white shadow-lg border border-gray-200">
        {/* Header */}
        <div className="border-b border-gray-200 px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 p-3 rounded-xl">
              <LockKeyhole className="text-green-600" size={24} />
            </div>

            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Change Password
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                Update your account password securely.
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="p-8 space-y-6">

          {/* Old Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Old Password
            </label>

            <div className="relative">
             <input
  type={showPassword.old ? "text" : "password"}
  value={form.oldPassword}
  onChange={(e) =>
    setForm({
      ...form,
      oldPassword: e.target.value,
    })
  }
  placeholder="Enter old password"
  className="w-full rounded-xl border border-gray-300 px-4 py-3 pr-12 outline-none focus:border-green-500"
/>

<button
  type="button"
  onClick={() =>
    setShowPassword({
      ...showPassword,
      old: !showPassword.old,
    })
  }
  className="absolute right-4 top-3"
>
  {showPassword.old ? <EyeOff size={20} /> : <Eye size={20} />}
</button>

{errors.oldPassword && (
  <p className="mt-1 text-sm text-red-500">
    {errors.oldPassword}
  </p>
)}
            
            </div>
          </div>

          {/* New Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Password
            </label>

            <div className="relative">
            <input
  type={showPassword.new ? "text" : "password"}
  value={form.newPassword}
  onChange={(e) =>
    setForm({
      ...form,
      newPassword: e.target.value,
    })
  }
  placeholder="Enter new password"
  className="w-full rounded-xl border border-gray-300 px-4 py-3 pr-12 outline-none focus:border-green-500"
/>

<button
  type="button"
  onClick={() =>
    setShowPassword({
      ...showPassword,
      new: !showPassword.new,
    })
  }
  className="absolute right-4 top-3"
>
  {showPassword.new ? <EyeOff size={20} /> : <Eye size={20} />}
</button>

{errors.newPassword && (
  <p className="mt-1 text-sm text-red-500">
    {errors.newPassword}
  </p>
)}

    
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm Password
            </label>

            <div className="relative">
             <input
  type={showPassword.confirm ? "text" : "password"}
  value={form.confirmPassword}
  onChange={(e) =>
    setForm({
      ...form,
      confirmPassword: e.target.value,
    })
  }
  placeholder="Confirm password"
  className="w-full rounded-xl border border-gray-300 px-4 py-3 pr-12 outline-none focus:border-green-500"
/>

<button
  type="button"
  onClick={() =>
    setShowPassword({
      ...showPassword,
      confirm: !showPassword.confirm,
    })
  }
  className="absolute right-4 top-3"
>
  {showPassword.confirm ? <EyeOff size={20} /> : <Eye size={20} />}
</button>

{errors.confirmPassword && (
  <p className="mt-1 text-sm text-red-500">
    {errors.confirmPassword}
  </p>
)}

              
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3 pt-2">
           <button
  onClick={() => nav("/user/dashboard")}
  className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
>
  Cancel
</button>

<button
  onClick={getdata}
  className="px-6 py-3 rounded-xl bg-green-600 hover:bg-green-700 text-white font-medium transition"
>
  Change Password
</button>
          </div>
        </div>
      </div>
    </div>
  );
}