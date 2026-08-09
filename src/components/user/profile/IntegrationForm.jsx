import {
  Eye,
  Copy,
  Sparkles,
  Phone,
  Hash,
  KeyRound,
  Webhook,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function IntegrationForm({ data }) {
  const nav = useNavigate();

  const onpasschange = () => {
    nav("/changepassword");
  };

  const copyWebhook = () => {
    if (!data?.webhookVerifyToken) return;
    navigator.clipboard.writeText(data.webhookVerifyToken);
    alert("Webhook token copied.");
  };

  return (
    <div className="rounded-r-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 border-b bg-gradient-to-r from-green-600 to-green-500 px-8 py-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/20">
          <Sparkles className="text-white" size={24} />
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">
            WhatsApp Business Integration
          </h2>

          <p className="text-sm text-green-100">
            Connected Meta Business API details
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="space-y-7 p-8">
        {/* Business Name */}
        <div>
          <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            Business Name
          </label>

          <input
            value={data?.fullName || ""}
            readOnly
            className="mt-2 h-14 w-full rounded-xl border bg-gray-50 px-4 text-gray-700"
          />
        </div>

        {/* Phone + Phone Id */}
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
              <Phone size={14} />
              Phone Number
            </label>

            <input
              value={data?.phoneNumber || ""}
              readOnly
              className="h-14 w-full rounded-xl border bg-gray-50 px-4"
            />
          </div>

          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
              <Hash size={14} />
              Phone Number ID
            </label>

            <input
              value={data?.phoneNumberId || ""}
              readOnly
              className="h-14 w-full rounded-xl border bg-gray-50 px-4"
            />
          </div>
        </div>

        {/* Token + WABA */}
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
              <KeyRound size={14} />
              Access Token
            </label>

            <div className="relative">
              <input
                type="password"
                value={data?.accessToken || ""}
                readOnly
                className="h-14 w-full rounded-xl border bg-gray-50 px-4 pr-12"
              />

              <Eye
                size={18}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              />
            </div>

            <p className="mt-2 text-xs text-gray-500">
              Your Meta permanent access token.
            </p>
          </div>

          <div>
            <label className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
              WABA ID
            </label>

            <input
              value={data?.wabaId || ""}
              readOnly
              className="h-14 w-full rounded-xl border bg-gray-50 px-4"
            />
          </div>
        </div>

        {/* Webhook */}
        <div>
          <label className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <Webhook size={14} />
            Webhook Verify Token
          </label>

          <div className="flex gap-3">
            <input
              value={data?.webhookVerifyToken || ""}
              readOnly
              className="h-14 flex-1 rounded-xl border bg-gray-50 px-4"
            />

            <button
              onClick={copyWebhook}
              className="flex h-14 w-14 items-center justify-center rounded-xl border hover:bg-green-50 hover:border-green-500 transition"
            >
              <Copy size={20} />
            </button>
          </div>

          <p className="mt-2 text-xs text-gray-500">
            Copy this token and paste it into your Meta Webhook configuration.
          </p>
        </div>

        <div className="flex justify-end border-t pt-6">
          <button
            onClick={onpasschange}
            className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white shadow hover:bg-green-700 transition"
          >
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
}