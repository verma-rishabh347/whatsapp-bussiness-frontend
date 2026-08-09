import api from "../../../../api/axios";
import { useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Preview() {
  const location = useLocation();
  const recipients = location.state?.recipients || [];
  const templateid = location.state?.templateid;

  const [template, setTemplate] = useState(null);
  const [variableValues, setVariableValues] = useState({}); // { 1: "value", 2: "value" }
  const [sending, setSending] = useState(false);

  const getTemplate = async () => {
    try {
      const res = await api.get(`Templates/${templateid}`);
      setTemplate(res.data.data);

      if (res.data.data?.variables?.length) {
        const initialValues = {};
        res.data.data.variables.forEach((v) => {
          initialValues[v.index] = "";
        });
        setVariableValues(initialValues);
      }
    } catch (err) {
      console.log(err);
    }
  };

  console.log(recipients);
  



  useEffect(() => {
    getTemplate();
  }, [templateid]);

  const handleVariableChange = (index, value) => {
    setVariableValues((prev) => ({ ...prev, [index]: value }));
  };

  const getPreviewBody = () => {
  if (!template?.body) return "No preview available.";

  let previewText = template.body;

  (template.variables ?? []).forEach((v) => {
    previewText = previewText.replaceAll(
      v.placeholder,
      variableValues[v.index] || v.placeholder
    );
  });

  return previewText;
};

  // ek hi broadcast call — sab conversationIds ek saath
  const templatesend = async () => {
    if (!recipients.length) {
      console.log("No recipients selected");
      return;
    }

   const payload = {
  templateId: templateid,
  conversationIds: recipients.map((r) => r.id ?? r),

  variables: (template?.variables ?? []).map((v) => ({
    index: v.index,
    name:
      template.parameterFormat === "NAMED"
        ? v.placeholder.replace(/[{}]/g, "")
        : undefined,
    value: variableValues[v.index] ?? "",
  })),

  buttons: (template?.buttons ?? []).map((btn, index) => ({
    sequence: index,
    value: btn.value ?? btn.text ?? "",
  })),

  headerMediaUrl: template?.headerMediaUrl,
};

    setSending(true);
    try {
      await api.post(`/Broadcast`, payload);
      console.log("Broadcast sent successfully");
    } catch (err) {
      console.log(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mb-8 overflow-hidden rounded-[28px] border border-gray-200 bg-white shadow-xl">
      <div className="flex items-start justify-between gap-4 border-b border-gray-200 px-6 py-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-600">
            Template preview
          </p>
          <h2 className="mt-2 text-xl font-semibold text-gray-900">
            {template?.name || "Untitled template"}
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            {template?.language || "Unknown language"}
          </p>
        </div>
      </div>

      <div className="bg-[#f5f7f8] px-4 py-6 md:px-8">
        <div className="mx-auto max-w-2xl rounded-[30px] bg-white p-4 shadow-[0_18px_40px_rgba(15,23,42,0.08)] md:p-6">
          <div className="mb-4 flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
              <span className="text-sm font-bold">WA</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">
                WhatsApp template preview
              </p>
              <p className="text-xs text-gray-500">
                {template?.category || template?.typeName || "Template content"}
              </p>
            </div>
          </div>

          <div className="rounded-[24px] bg-slate-50 p-4 md:p-5">
            <div className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
              {getPreviewBody()}
            </div>
          </div>

          {template?.variables?.length > 0 && (
            <div className="mt-5 space-y-3">
              <p className="text-xs uppercase tracking-wide text-slate-400">Variables</p>
              {template.variables.map((v) => (
                <div key={v.index} className="flex items-center gap-3">
                  <span className="w-14 shrink-0 text-sm font-medium text-slate-500">
                    {v.placeholder}
                  </span>
                  <input
                    type="text"
                    value={variableValues[v.index] || ""}
                    onChange={(e) => handleVariableChange(v.index, e.target.value)}
                    placeholder={`Value for ${v.placeholder}`}
                    className="w-full rounded-xl border border-gray-200 px-3 py-2 text-sm outline-none focus:border-emerald-500"
                  />
                </div>
              ))}
            </div>
          )}

          {template?.buttons?.length > 0 && (
            <div className="mt-5">
              <p className="mb-2 text-xs uppercase tracking-wide text-slate-400">Buttons</p>
              <div className="flex flex-wrap gap-2">
                {template.buttons.map((btn, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1.5 text-xs font-medium text-emerald-700"
                  >
                    {btn.text || btn.type || `Button ${i + 1}`}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-slate-400">Name</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{template?.name || "N/A"}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-slate-400">Language</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{template?.language || "N/A"}</p>
            </div>
            <div className="rounded-2xl bg-slate-50 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-slate-400">Type</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {template?.category || template?.typeName || "N/A"}
              </p>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={templatesend}
              disabled={sending}
              className="rounded-full bg-emerald-600 px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
            >
              {sending ? "Sending..." : "Send Broadcast"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}