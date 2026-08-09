import { X } from "lucide-react";
import api from "../../../api/axios";

function getTemplateBody(template = {}) {
  return (
    template.name||
    template.body ||
    template.templatebody ||
    template.content ||
    template.message ||
    ""
  );
}

export default function TemplatePreview({ template, onClose }) {
  const body = getTemplateBody(template);

  const handleDelete = async () => {
  try {
    const res = await api.delete(`/Templates/${template.id}`);

    console.log(res);

    onClose();
  } catch (err) {
    console.error(err);
  }

};
const handleDeletemeta = async () => {
  try {
    console.log(template.name);
    const res = await api.delete(`/Templates/meta/${template.name}`);

    console.log(res);

    onClose();
  } catch (err) {
    console.error(err);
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

       

        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-gray-200 bg-white p-2 text-gray-500 transition hover:border-gray-300 hover:text-gray-900"
          aria-label="Close preview"
        >
          <X size={18} />
        </button>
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
                {template?.category || template?._category || "Template content"}
              </p>
            </div>
          </div>

          <div className="rounded-[24px] bg-slate-50 p-4 md:p-5">
            <div className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
              {body || "No preview available."}
            </div>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Name
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {template?.name || "N/A"}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Language
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {template?.language || "N/A"}
              </p>
            </div>

            <div className="rounded-2xl bg-slate-50 px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-slate-400">
                Type
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-900">
                {template?.category || template?._category || "N/A"}
              </p>
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-4 ">
           <button

    type="button"

     onClick={handleDelete}

    className="rounded-3xl border border-red-200 text-2xl bg-red-50 px-7 py-2  text-red-600 transition hover:bg-red-100"

  >

    Delete

  </button>
  <button

    type="button"

     onClick={handleDeletemeta}

    className="rounded-3xl border border-red-200 text-2xl bg-red-50 px-7 py-2  text-red-600 transition hover:bg-red-100"

  >

    Delete From Meta

  </button>
        </div>
      </div>
    </div>
  );
}
