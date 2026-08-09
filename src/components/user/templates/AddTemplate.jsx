import { useState, useRef } from "react";
import { Plus, Trash2, Send, CheckCircle2 } from "lucide-react";
import api from "../../../api/axios";

const META_CATEGORIES = ["MARKETING", "UTILITY", "AUTHENTICATION"];
const LANGUAGES = [
   { v: "en_US", l: "English (US)" },
  { v: "hi", l: "Hindi" },
];

const inputCls = "w-full border border-stone-200 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-800/20 focus:border-emerald-800";

const emptyForm = () => ({
  metaName: "",  metaCategory: "MARKETING", language: "en_US",
  varFormat: "positional", body: "", varMap: [],
});

function slugKey(s) {
  return s.toLowerCase().trim().replace(/[^a-z0-9_]+/g, "_").replace(/^_+|_+$/g, "");
}

function Field({ label, hint, extraClass = "", children }) {
  return (
    <div className={`flex flex-col gap-1.5 ${extraClass}`}>
      <label className="text-[13px] font-bold text-stone-800">{label}</label>
      {children}
      {hint && <span className="text-[11.5px] text-stone-500">{hint}</span>}
    </div>
  );
}

export default function AddTemplate() {
  const [form, setForm] = useState(emptyForm());
  const [errors, setErrors] = useState([]);
  const [apiError, setApiError] = useState("");
  const [justAdded, setJustAdded] = useState(false);
  const bodyRef = useRef(null);

  const isPositional = form.varFormat === "positional";

  function nextPositionalToken(varMap) {
    const nums = varMap.map((v) => parseInt(v.token, 10)).filter((n) => !isNaN(n));
    let n = 1;
    while (nums.includes(n)) n++;
    return String(n);
  }

  function nextNamedToken(varMap) {
    let i = 1;
    let key = "name" + i;
    while (varMap.find((v) => v.token === key)) { i++; key = "name" + i; }
    return key;
  }

  function setVarFormat(fmt) {
    setForm((f) => ({ ...f, varFormat: fmt, body: "", varMap: [] }));
  }

  function addVariable() {
    const token = isPositional ? nextPositionalToken(form.varMap) : nextNamedToken(form.varMap);
    setForm((f) => ({ ...f, varMap: [...f.varMap, { token }] }));
    insertVar(token);
  }

  function renameToken(i, val) {
    setForm((f) => {
      const old = f.varMap[i];
      const cleanVal = slugKey(val);
      const varMap = f.varMap.map((v, idx) => (idx === i ? { ...v, token: cleanVal } : v));
      const body = f.body.split(`{{${old.token}}}`).join(`{{${cleanVal}}}`);
      return { ...f, body, varMap };
    });
  }

  function removeVarField(i) {
    setForm((f) => ({ ...f, varMap: f.varMap.filter((_, idx) => idx !== i) }));
  }

  function isTokenUsed(token) {
    return form.body.includes(`{{${token}}}`);
  }

  function insertVar(token) {
    const ta = bodyRef.current;
    const chunk = `{{${token}}}`;
    if (!ta) { setForm((f) => ({ ...f, body: f.body + chunk })); return; }
    const start = ta.selectionStart ?? form.body.length;
    const end = ta.selectionEnd ?? form.body.length;
    const newBody = form.body.slice(0, start) + chunk + form.body.slice(end);
    setForm((f) => ({ ...f, body: newBody }));
    requestAnimationFrame(() => {
      ta.focus();
      ta.selectionStart = ta.selectionEnd = start + chunk.length;
    });
  }

  function onBodyChange(val) {
    const pattern = isPositional ? /\{\{(\d+)\}\}/g : /\{\{([a-zA-Z_][a-zA-Z0-9_]*)\}\}/g;
    const found = [...new Set([...val.matchAll(pattern)].map((m) => m[1]))];
    setForm((f) => {
      let varMap = [...f.varMap];
      found.forEach((tok) => {
        if (!varMap.find((v) => v.token === tok)) varMap.push({ token: tok });
      });
      if (isPositional) varMap.sort((a, b) => parseInt(a.token, 10) - parseInt(b.token, 10));
      return { ...f, body: val, varMap };
    });
  }

  function validate() {
    const errs = [];
    if (!form.metaName.trim()) errs.push("Meta template name is must");
    else if (!/^[a-z0-9_]+$/.test(form.metaName.trim())) errs.push("Meta template name must be lowercase_snake_case .");
    if (!form.body.trim()) errs.push("Body is must.");
    if (!isPositional) {
      const badToken = form.varMap.find((v) => !v.token || !/^[a-z0-9_]+$/.test(v.token));
      if (badToken) errs.push("For all named variable  key must be in lowercase_snake_case mein hona chahiye.");
    }
    return errs;
  }

  const handleAdd = async () => {
  const errs = validate();

  if (errs.length) {

  setErrors(errs);

  setApiError("");

  setJustAdded(false);

  return;

}


  try {
    const payload = {
      name: form.metaName.trim(),
      category: form.metaCategory,
      language: form.language,
      parameterFormat: isPositional ? "POSITIONAL" : "NAMED",
      body: form.body.trim(),
    };

    const res = await api.post("/Templates", payload);

    if (res.data.success) {
      setErrors([]);
      setForm(emptyForm());
      setJustAdded(true);
      setTimeout(() => setJustAdded(false), 2500);
    } else {
      setErrors([res.data.message || "Template create failed"]);
    }
  } catch (err) {
  setJustAdded(false);
  setApiError(
    err.response?.data?.message ||
    err.response?.data?.errors?.[0] ||
    "Something went wrong",
  );
}
};

  return (
    <div className="min-h-screen w-full bg-stone-50 py-10 px-4">
      <div className=" ml-20 mr-20 mx-auto bg-white border border-stone-200 rounded-2xl shadow-sm">
        <div className="flex items-center px-6 py-5 border-b border-stone-200">
          
          <h2 className=" text-2xl font-bold tracking-tight">Create WhatsApp template</h2>
        </div>

        <div className="px-20 py-9">
          {errors.length > 0 && (
            <div className="mb-5 bg-rose-50 border border-rose-200 text-rose-700 text-xs rounded-lg px-4 py-3">
              <div className="font-semibold mb-1">Some details are missing :</div>
              <ul className="list-disc pl-4 space-y-0.5">
                {errors.map((e, i) => <li key={i}>{e}</li>)}
              </ul>
            </div>
          )}

          {justAdded && (
            <div className="mb-5 bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs rounded-lg px-4 py-3 flex items-center gap-2 font-semibold">
              <CheckCircle2 size={14} /> Template add ho gaya!
            </div>
          )}

          <div className="grid grid-cols-2 gap-4 mb-4">
            <Field label="Meta template name" hint="lowercase_snake_case · auto-suggested, editable">
              <input
                value={form.metaName}
                onChange={(e) => setForm((f) => ({ ...f, metaName: e.target.value }))}
                placeholder="birthday_wish_v1"
                className={inputCls + " font-mono"}
              />
            </Field>
            <Field label="Meta category">
              <select value={form.metaCategory} onChange={(e) => setForm((f) => ({ ...f, metaCategory: e.target.value }))} className={inputCls}>
                {META_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            
            <Field label="Language">
              <select value={form.language} onChange={(e) => setForm((f) => ({ ...f, language: e.target.value }))} className={inputCls}>
                {LANGUAGES.map((l) => <option key={l.v} value={l.v}>{l.l}</option>)}
              </select>
            </Field>
          </div>

          <Field >
            <div className="inline-flex rounded-lg border border-stone-200 overflow-hidden w-fit">
              <button
                type="button"
                onClick={() => setVarFormat("positional")}
                className={`px-3.5 py-2 text-xs font-semibold transition-colors ${isPositional ? "bg-emerald-800 text-white" : "bg-white text-stone-600 hover:bg-stone-50"}`}
              >
                1. Positional Variables
              </button>
              <button
                type="button"
                onClick={() => setVarFormat("named")}
                className={`px-3.5 py-2 text-xs font-semibold border-l border-stone-200 transition-colors ${!isPositional ? "bg-emerald-800 text-white" : "bg-white text-stone-600 hover:bg-stone-50"}`}
              >
                2. Named Variables
              </button>
            </div>
          </Field>

          <Field
            label="Body — insert variables"
            hint='Click "Add variable" to add variables to your Template.'
            extraClass="mt-4"
          >
            <textarea
              ref={bodyRef}
              value={form.body}
              onChange={(e) => onBodyChange(e.target.value)}
              placeholder={isPositional ? "Hi {{1}}, ..." : "Hi {{name1}}, ..."}
              rows={4}
              className={inputCls + " resize-y font-mono"}
            />
          </Field>

          {form.varMap.length > 0 && (
            <div className="flex flex-wrap gap-2.5 mt-3 mb-1">
              {form.varMap.map((v, i) => {
                const used = isTokenUsed(v.token);
                return (
                  <div
                    key={i}
                    className={`flex items-center gap-2 pl-3 pr-2.5 py-2 rounded-lg border font-mono text-sm font-semibold ${
                      used ? "bg-stone-100 border-stone-200 text-stone-500" : "bg-emerald-50 border-dashed border-emerald-300 text-emerald-800"
                    }`}
                  >
                    {isPositional ? (
                      <button
                        onClick={() => !used && insertVar(v.token)}
                        disabled={used}
                        className={used ? "cursor-not-allowed" : "hover:text-emerald-900"}
                      >
                        {`{{${v.token}}}`}
                      </button>
                    ) : (
                      <>
                        <span>{"{{"}</span>
                        <input
                          value={v.token}
                          onChange={(e) => renameToken(i, e.target.value)}
                          className="bg-transparent border-none outline-none text-center px-0"
                          style={{ width: `${Math.max(v.token.length, 4)}ch` }}
                        />
                        <span>{"}}"}</span>
                        {!used && (
                          <button onClick={() => insertVar(v.token)} className="hover:text-emerald-900 pl-1" title="Insert">
                            <Plus size={13} />
                          </button>
                        )}
                      </>
                    )}
                    {!used && (
                      <button onClick={() => removeVarField(i)} className="text-stone-400 hover:text-rose-600 pl-1">
                        <Trash2 size={13} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          <button onClick={addVariable} className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 border border-stone-200 rounded-md hover:bg-stone-50 mt-2">
            <Plus size={12} /> Add variable
          </button>
        </div>

        <div className="flex justify-end gap-2.5 px-6 py-4 border-t border-stone-200">
          <button onClick={() => { setForm(emptyForm()); setErrors([]); }} className="px-4 py-2.5 text-sm font-semibold border border-stone-200 rounded-lg hover:bg-stone-50">
            Clear
          </button>
          <button onClick={handleAdd} className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold bg-emerald-800 hover:bg-emerald-900 text-white rounded-lg">
            <Send size={14} /> Add template
          </button>
        </div>
        {apiError && (
  <div className="mb-5 bg-red-50 border border-red-200 text-red-700 rounded-lg px-4 py-3">
    {apiError}
  </div>
)}
      </div>
    </div>
  );
}