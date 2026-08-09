import { useEffect, useMemo, useState } from "react";
import { BadgeCheck, FileText, RefreshCw, ShieldCheck, Rocket, MessageSquareText, Edit } from "lucide-react";
import api from "../../../api/axios";
import TemplatePreview from "./TemplatePreview";
import EditTemplate from "./EditTemplate";
import { useNavigate } from "react-router-dom";
import { Link } from "lucide-react";

const CATEGORY_META = {
  authentication: {
    label: "Auth",
    description: "OTP and login verification templates",
    icon: ShieldCheck,
    color: "emerald",
  },
  utility: {
    label: "Utility",
    description: "Transactional updates and alerts",
    icon: MessageSquareText,
    color: "blue",
  },
  marketing: {
    label: "Promotion",
    description: "Offers, campaigns, and growth messages",
    icon: Rocket,
    color: "amber",
  },
};

function normalizeCategory(template = {}) {
  const raw =
    template.category ??
    template.templateCategory ??
    template.type ??
    template.metaCategory ??
    "";

  const value = String(raw).trim().toLowerCase();

  if (["auth", "authentication"].includes(value)) return "authentication";
  if (["utility"].includes(value)) return "utility";
  if (["marketing", "promotion"].includes(value)) return "marketing";
  return "utility";
}

function getBody(template = {}) {
  return (
    template.body ||
    template.templatebody ||
    template.content ||
    template.message ||
    ""
  );
}

export default function Template() {
  const [templates, setTemplates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [error, setError] = useState("");
    const navigate = useNavigate();
  

  const getTemplates = async () => {
    try {
      setError("");
      const res = await api.get("/Templates");
      setTemplates(res.data?.data || []);
    } catch (err) {
      console.log(err);
      setError("Templates could not be loaded right now.");
      setTemplates([]);
    } finally {
      setLoading(false);
    }
  };

  const refreshtemplate = async () => {
    try {
      setRefreshing(true);
      await api.get("/Templates/FetchTemplates");
      await getTemplates();
    } catch (err) {
      console.log(err);
      setError("Refresh failed. Try again.");
    } finally {
      setRefreshing(false);
    }
  };

  useEffect(() => {
    let ignore = false;

    (async () => {
      try {
        setError("");
        const res = await api.get("/Templates");
        if (ignore) return;
        setTemplates(res.data?.data || []);
      } catch (err) {
        if (ignore) return;
        console.log(err);
        setError("Templates could not be loaded right now.");
        setTemplates([]);
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    })();

    return () => {
      ignore = true;
    };
  }, []);

  const enrichedTemplates = useMemo(() => {
    return templates.map((template) => {
      const category = normalizeCategory(template);

      return {
        ...template,
        _category: category,
        _categoryMeta: CATEGORY_META[category] || CATEGORY_META.utility,
        _body: getBody(template),
      };
    });
  }, [templates]);

  const summary = useMemo(() => {
    return enrichedTemplates.reduce(
      (acc, template) => {
        acc.all += 1;
        acc[template._category] += 1;
        return acc;
      },
      { all: 0, authentication: 0, utility: 0, marketing: 0 }
    );
  }, [enrichedTemplates]);

  const previewTemplate = async (id) => {
    try {
      const res = await api.get(`/Templates/${id}`);
      setSelectedTemplate(res.data?.data || null);
    } catch (err) {
      console.log(err);
      setError("Preview could not be loaded.");
    }
  };

  const [edittemplate,setedittemplate] = useState(null);
  const [editopen,seteditopen]=useState(false);

  const EditTemplateopen =  (id) =>
  {
    setedittemplate(id);
    seteditopen(true);
  }
  const EditTemplateclose =  () =>
  {
    setedittemplate(null);
    seteditopen(false);
  }


  if (loading) {
    return (
      <div className="flex min-h-[24rem] items-center justify-center">
        <div className="text-sm font-medium text-gray-500">Loading templates...</div>
      </div>
    );
  }




  return (
    <div className="space-y-6 p-6">

        <EditTemplate id={edittemplate} editopen={editopen}  EditTemplateclose={EditTemplateclose}     />



      <div className="rounded-[28px] bg-green-900 px-6 py-6 text-white shadow-lg">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">
              Meta template library
            </p>
            <h1 className="mt-2 text-3xl font-semibold">
              WhatsApp Templates
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-white/70">
              Templates are organized by Meta categories: Auth, Utility, and Promotion.
            </p>
          </div>

          <div className=" flex gap-4 ">
            <button
            type="button"
            onClick={refreshtemplate}
            disabled={refreshing}
            className="inline-flex items-center justify-center gap-2 rounded-2xl  bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <RefreshCw size={17} className={refreshing ? "animate-spin" : ""} />
            {refreshing ? "Refreshing" : "Refresh templates"}
          </button>
          <button

          onClick={()=>navigate("/user/addtemplate")}
            
            
            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-70"
          >
            
            + Add Template
          </button>
          </div>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl bg-white/10 p-4 backdrop-blur">
            <div className="text-xs uppercase tracking-wide text-white/60">Total</div>
            <div className="mt-2 text-3xl font-semibold">{summary.all}</div>
          </div>

          {Object.entries(CATEGORY_META).map(([key, meta]) => {
            const Icon = meta.icon;
            return (
              <div key={key} className="rounded-2xl bg-white/10 p-4 backdrop-blur">
                <div className="flex items-center justify-between">
                  <div className="text-xs uppercase tracking-wide text-white/60">
                    {meta.label}
                  </div>
                  <Icon size={18} className="text-emerald-200" />
                </div>
                <div className="mt-2 text-3xl font-semibold">{summary[key]}</div>
              </div>
            );
          })}
        </div>
      </div>

      {error ? (
        <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          {error}
        </div>
      ) : null}

      {selectedTemplate ? (
        <TemplatePreview
          template={selectedTemplate}
          onClose={() => setSelectedTemplate(null)}
        />
      ) : null}

      {enrichedTemplates.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-500">
            <FileText size={22} />
          </div>
          <h3 className="mt-4 text-xl font-semibold text-gray-700">
            No Templates Found
          </h3>
          <p className="mt-2 text-gray-500">
            This WhatsApp number does not have any templates yet.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {enrichedTemplates.map((template) => {
            const meta = template._categoryMeta;
            const Icon = meta.icon;
            const statusApproved = template.status === "APPROVED";

            return (
              <div
                key={template.id}
                className="group rounded-[28px] border border-gray-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      <Icon size={14} />
                      {meta.label}
                    </div>
                    <h2 className="mt-3 break-words text-lg font-semibold text-slate-900">
                      {template.name}
                    </h2>
                    <p className="mt-1 text-xs text-gray-500">
                      #{template.metaTemplateId || "N/A"}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      statusApproved
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {template.status || "UNKNOWN"}
                  </span>
                </div>

        

                <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl bg-gray-50 px-3 py-3">
                    <p className="text-xs uppercase tracking-wide text-gray-400">
                      Language
                    </p>
                    <p className="mt-1 font-semibold text-gray-900">
                      {template.language || "Unknown"}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-gray-50 px-3 py-3">
                    <p className="text-xs uppercase tracking-wide text-gray-400">
                      Active
                    </p>
                    <p className="mt-1 font-semibold text-gray-900">
                      {template.isActive ? "Yes" : "No"}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex gap-5">
                  <button
                    type="button"
                    onClick={() => previewTemplate(template.id)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-600 px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
                  >
                    <BadgeCheck size={16} />
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => EditTemplateopen(template.id)}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-emerald-600 px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
                  >
                    <Edit size={16} />
                    Edit Template
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

    


    </div>
  );
}
