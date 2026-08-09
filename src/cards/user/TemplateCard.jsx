function getCategoryLabel(template = {}) {
  const raw =
    template.category ??
    template.templateCategory ??
    template.type ??
    template.metaCategory ??
    "";

  const value = String(raw).trim().toLowerCase();

  if (["auth", "authentication"].includes(value)) return "Auth";
  if (["utility"].includes(value)) return "Utility";
  if (["marketing", "promotion"].includes(value)) return "Promotion";
  return raw || "Utility";
}

export default function TemplateCard({ template = {} }) {
  const approved = template.status === "APPROVED";

  return (
    <div className="rounded-[24px] border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="break-words text-lg font-semibold text-gray-900">
            {template.name || "Untitled template"}
          </h3>
          <p className="mt-1 text-xs text-gray-500">
            {template.language || "Unknown language"}
          </p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            approved
              ? "bg-emerald-100 text-emerald-700"
              : "bg-amber-100 text-amber-700"
          }`}
        >
          {template.status || "UNKNOWN"}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
        <span className="rounded-full bg-slate-100 px-3 py-1 text-slate-700">
          {getCategoryLabel(template)}
        </span>
        {template.metaTemplateId ? (
          <span className="rounded-full bg-gray-100 px-3 py-1 text-gray-600">
            #{template.metaTemplateId}
          </span>
        ) : null}
      </div>

      <div className="mt-5">
        <button
          type="button"
          className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          Use Template
        </button>
      </div>
    </div>
  );
}
