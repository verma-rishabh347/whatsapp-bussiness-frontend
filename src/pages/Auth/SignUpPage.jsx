import { ShieldCheck, Zap, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";
import { useState } from "react";

export default function SignupPage() {
      const navigate = useNavigate();
   

      const [errors, setErrors] = useState({});

     const [form, setForm] = useState({
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  password: ""
});




const validate = () => {
  const newErrors = {};

  // First Name
  if (!form.firstName.trim()) {
    newErrors.firstName = "First Name is required";
  } else if (!/^[A-Za-z ]+$/.test(form.firstName)) {
    newErrors.firstName = "Only letters are allowed";
  } else if (form.firstName.length > 50) {
    newErrors.firstName = "Maximum 50 characters";
  }

  // Last Name (Optional)
  if (form.lastName.trim()) {
    if (!/^[A-Za-z ]+$/.test(form.lastName)) {
      newErrors.lastName = "Only letters are allowed";
    } else if (form.lastName.length > 50) {
      newErrors.lastName = "Maximum 50 characters";
    }
  }

  // Email
  if (!form.email.trim()) {
    newErrors.email = "Email is required";
  } else if (
    !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(form.email)
  ) {
    newErrors.email = "Invalid email address";
  }

  // Phone Number
  if (!form.phoneNumber.trim()) {
    newErrors.phoneNumber = "Phone number is required";
  } else if (!/^[6-9]\d{9}$/.test(form.phoneNumber)) {
    newErrors.phoneNumber = "Enter a valid 10-digit mobile number";
  }

  // Password
  if (!form.password) {
    newErrors.password = "Password is required";
  } else if (
    !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&]).{8,30}$/.test(form.password)
  ) {
    newErrors.password =
      "Password must contain uppercase, lowercase, number & special character";
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};


const handleContinue = async () => {
  if (!validate()) return;

  try {
    const response = await api.post("/user/register", {
  firstName: form.firstName.trim(),
  lastName: form.lastName.trim(),
  email: form.email.trim().toLowerCase(),
  phoneNumber: form.phoneNumber.trim(),
  password: form.password,
});
   navigate("/verifyotp", {
  state: {
    username: form.email.trim().toLowerCase(),
    type: "signup",
  },
});

console.log(response);


  } catch (err) {
    // alert(err.response?.data?.message || "Registration Failed");
    console.log(err);
  }
};

  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-100">

      <div className="max-w-7xl mx-auto min-h-screen grid lg:grid-cols-2">

        {/* Left */}

        <div className="flex flex-col justify-center px-16">

          <span className="w-fit rounded-full bg-green-100 text-green-700 px-4 py-1 text-sm font-semibold">
            WHATSAPP BUSINESS
          </span>

          <h1 className="mt-6 text-6xl font-extrabold leading-tight text-gray-900">
            Grow your
            <br />
            customer
            <span className="text-green-600"> conversations</span>
            <br />
            with CD WhatsApp.
          </h1>

          <p className="mt-6 text-xl text-gray-600 max-w-xl">
            Manage multiple WhatsApp Business numbers, templates,
            conversations and campaigns from one powerful dashboard.
          </p>

          <div className="mt-10 grid grid-cols-2 gap-5">

            <div className="rounded-2xl border bg-white p-6 shadow-sm">

              <Zap className="text-green-600 mb-4" />

              <h3 className="font-semibold text-lg">
                Instant Setup
              </h3>

              <p className="text-gray-500 mt-2">
                Connect your number within minutes.
              </p>

            </div>

            <div className="rounded-2xl border bg-white p-6 shadow-sm">

              <ShieldCheck className="text-green-600 mb-4" />

              <h3 className="font-semibold text-lg">
                Secure Platform
              </h3>

              <p className="text-gray-500 mt-2">
                Powered by Meta Cloud API.
              </p>

            </div>

          </div>

          <div className="mt-10 flex items-center gap-3">

          

            <p className="text-gray-600">
              Trusted by <b>2500+</b> businesses.
            </p>

          </div>

        </div>

        {/* Right */}

        <div className="flex justify-center items-center p-10">

          <div className="w-full max-w-md rounded-3xl bg-white border shadow-xl p-8">

            <h2 className="text-4xl font-bold">
              Get Started
            </h2>

            <p className="text-gray-500 mt-2">
              Create your business workspace.
            </p>

            <div className="space-y-5 mt-8">

              <div>

                <label className="text-sm font-medium">
                  First Name
                </label>

               <input
  type="text"
  maxLength={100}
  value={form.firstName}
 onChange={(e) => {
  const value = e.target.value.replace(/[^A-Za-z ]/g, "");

  setForm({
    ...form,
    firstName: value,
  });
}}
  className="mt-2 w-full h-12 rounded-xl border px-4 outline-none focus:ring-2 focus:ring-green-500"
  placeholder="Rishabh"
/>

{errors.firstName && (
  <p className="mt-1 text-sm text-red-500">
    {errors.firstName}
  </p>
)}

              </div>

              <div>

                <label className="text-sm font-medium">
                  Last Name
                </label>

               <input
  type="text"
  maxLength={100}
  value={form.lastName}
  onChange={(e) => {
  const value = e.target.value.replace(/[^A-Za-z ]/g, "");

  setForm({
    ...form,
    lastName: value,
  });
}}
  className="mt-2 w-full h-12 rounded-xl border px-4 outline-none focus:ring-2 focus:ring-green-500"
  placeholder="Verma"
/>

{errors.lastName && (
  <p className="mt-1 text-sm text-red-500">
    {errors.lastName}
  </p>
)}

              </div>

              <div>

                <label className="text-sm font-medium">
                  Business Email
                </label>

               <input
    type="email"
    value={form.email}
    onChange={(e) =>
  setForm({
    ...form,
    email: e.target.value.toLowerCase(),
  })
}
    
    className="mt-2 w-full h-12 rounded-xl border px-4 outline-none focus:ring-2 focus:ring-green-500"
    placeholder="john@company.com"
  />

  {errors.email && (
    <p className="mt-1 text-sm text-red-500">
      {errors.email}
    </p>
  )}

              </div>

              <div>

 <div>
  <label className="text-sm font-medium">
    Password
  </label>

  <input
    type="password"
    value={form.password}
    onChange={(e) =>
      setForm({
        ...form,
        password: e.target.value,
      })
    }
    className="mt-2 w-full h-12 rounded-xl border px-4 outline-none focus:ring-2 focus:ring-green-500"
    placeholder="********"
  />

  {errors.password && (
    <p className="mt-1 text-sm text-red-500">
      {errors.password}
    </p>
  )}
</div>
</div>

              <div>

                

               <div>
  <label className="text-sm font-medium">
    WhatsApp Number
  </label>

  <input
    type="tel"
    maxLength={10}
    value={form.phoneNumber}
    onChange={(e) =>
      setForm({
        ...form,
        phoneNumber: e.target.value.replace(/\D/g, ""),
      })
    }
    className="mt-2 w-full h-12 rounded-xl border px-4 outline-none focus:ring-2 focus:ring-green-500"
    placeholder="9876543210"
  />

  {errors.phoneNumber && (
    <p className="mt-1 text-sm text-red-500">
      {errors.phoneNumber}
    </p>
  )}
</div>

              </div>

            </div>

            <button onClick={handleContinue} className="mt-8 h-12 w-full rounded-xl bg-green-600 text-white font-semibold flex items-center justify-center gap-2 hover:bg-green-700 transition">

              Create Account

              <ArrowRight size={18} />

            </button>

            <div className="mt-8 border-t pt-6 text-center text-gray-500">

              Already have an account?

              <span className="ml-2 text-green-600 font-semibold cursor-pointer">
                Sign In
              </span>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}