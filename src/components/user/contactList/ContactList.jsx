import React, { useState, useEffect, useCallback } from "react";
import api from "../../../api/axios";
import EditContact from "./EditContact";
import { useNavigate } from "react-router-dom";

function unwrap(res) {
  // handles { data: [...] } wrapper as well as a bare array/object response
  const body = res?.data;
  if (body && typeof body === "object" && "data" in body) return body.data;
  return body;
}

/** GET /ConversationsCategorys */
async function apiGetCategories() {
  const res = await api.get("/ConversationsCategorys");
  const list = unwrap(res);
  return Array.isArray(list) ? list : [];
}

function mapConversationToContact(item, categoryNameById) {
  return {
    id: item.id,
    name: item.customerName || item.customerPhone || "Unknown",
    email: item.customerEmail || "",
    mobile: item.customerPhone || "",
    categoryId: item.conversationCategoryId ?? null,
    category:
      categoryNameById[item.conversationCategoryId] ||
      item.categoryName ||
      "Uncategorized",
    dob: item.dateOfBirth || "",
    dates: item.totalDates || "",
  };
}

/** GET /Conversation */
async function apiGetContacts(categoryNameById) {
  const res = await api.get("/Conversation");
  const list = unwrap(res);
  return Array.isArray(list)
    ? list.map((item) => mapConversationToContact(item, categoryNameById))
    : [];
}

/** POST /Conversation  (CreateConversationCommand) */
async function apiCreateContact(payload) {
  if (!payload.name || !payload.mobile) {
    throw new Error("Name and mobile number are required.");
  }
  if (!payload.conversationCategoryId) {
    throw new Error("Please select a category.");
  }

  const body = {
    customerPhone: payload.mobile,
    customerName: payload.name || null,
    email: payload.email || null,
    // DateOnly on the backend serializes fine from a "yyyy-MM-dd" string
    dateOfBirth: payload.dob || null,
    conversationCategoryId: Number(payload.conversationCategoryId),
    importantDates: (payload.importantDates || [])
      .filter((d) => d.label.trim() && d.date)
      .map((d) => ({
        name: d.label.trim(),
        date: d.date,
      })),
  };

  const res = await api.post("/Conversation", body);
  // CreateConversationCommand returns Result<string>, not the full record,
  // so we can't rely on the response to rebuild the row — the caller
  // re-fetches the list after this resolves.
  unwrap(res);
  return true;
}

/* =========================================================================
   HELPERS
   ========================================================================= */

function formatDob(dob) {
  if (!dob) return "\u2014";
  const d = new Date(dob + "T00:00:00");
  if (Number.isNaN(d.getTime())) return dob;
  const day = String(d.getDate()).padStart(2, "0");
  const month = d.toLocaleString("en-US", { month: "short" });
  const year = d.getFullYear();
  return `${day} ${month} ${year}`;
}

function initials(name) {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

/* =========================================================================
   NEW CONTACT MODAL
   ========================================================================= */

function NewContactModal({ open, onClose, onCreate }) {
  const emptyForm = {
    name: "",
    email: "",
    mobile: "",
    conversationCategoryId: "",
    dob: "",
    importantDates: [],
  };
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [categories, setCategories] = useState([]);
  const [categoriesLoading, setCategoriesLoading] = useState(false);

  // Categories are fetched fresh every time the modal is opened
  // (i.e. right when "New contact" is clicked).
  useEffect(() => {
    if (!open) return;

    setForm(emptyForm);
    setError("");

    const fetchCategories = async () => {
      setCategoriesLoading(true);
      try {
        const data = await apiGetCategories();
        setCategories(data);
      } catch (err) {
        console.error("Failed to load categories", err);
        setCategories([]);
      } finally {
        setCategoriesLoading(false);
      }
    };
    fetchCategories();
  }, [open]);

  if (!open) return null;

  const handleChange = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleImportantDateChange = (idx, field, value) => {
    setForm((f) => ({
      ...f,
      importantDates: f.importantDates.map((item, i) =>
        i === idx ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addImportantDate = () => {
    setForm((f) => ({
      ...f,
      importantDates: [...f.importantDates, { label: "", date: "" }],
    }));
  };

  const removeImportantDate = (idx) => {
    setForm((f) => ({
      ...f,
      importantDates: f.importantDates.filter((_, i) => i !== idx),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.conversationCategoryId) {
      setError("Please select a category.");
      return;
    }

    const invalidDate = form.importantDates.find(
      (d) => !d.label.trim() || !d.date
    );
    if (invalidDate) {
      setError("Please fill name and date for all important dates, or remove empty rows.");
      return;
    }

    setSaving(true);
    try {
      await onCreate(form);
      onClose();
    } catch (err) {
      setError(err?.response?.data?.message || err.message || "Something went wrong. Try again.");
    } finally {
      setSaving(false);
    }
  };


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-2">
      <div className="w-full  max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-1">
          <h2 className="text-lg font-semibold text-gray-900">New contact</h2>
          <button
            onClick={onClose}
            className="rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
            aria-label="Close"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          {error && (
            <div className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">{error}</div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Name</label>
            <input
              type="text"
              value={form.name}
              onChange={handleChange("name")}
              placeholder="Full name"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Mobile</label>
            <input
              type="tel"
              value={form.mobile}
              onChange={handleChange("mobile")}
              placeholder="+91XXXXXXXXXX"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              required
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              value={form.email}
              onChange={handleChange("email")}
              placeholder="name@example.com"
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Category</label>
            <select
              value={form.conversationCategoryId}
              onChange={handleChange("conversationCategoryId")}
              disabled={categoriesLoading}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 disabled:bg-gray-50"
              required
            >
              <option value="">
                {categoriesLoading ? "Loading categories..." : "Select category"}
              </option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {!categoriesLoading && categories.length === 0 && (
              <span className="mt-1 block text-xs text-gray-400">No categories found.</span>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Date of birth</label>
            <input
              type="date"
              value={form.dob}
              onChange={handleChange("dob")}
              className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">Important dates</label>
            <div className="space-y-2">
              {form.importantDates.length === 0 && (
                <div className="text-xs text-gray-400">No important dates added.</div>
              )}
              {form.importantDates.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Name (e.g. Anniversary)"
                    value={item.label}
                    onChange={(e) =>
                      handleImportantDateChange(idx, "label", e.target.value)
                    }
                    className="flex-1 rounded-lg border border-gray-200 px-2 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  />
                  <input
                    type="date"
                    value={item.date}
                    onChange={(e) =>
                      handleImportantDateChange(idx, "date", e.target.value)
                    }
                    className="rounded-lg border border-gray-200 px-2 py-2 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  />
                  <button
                    type="button"
                    onClick={() => removeImportantDate(idx)}
                    className="px-1 text-lg text-red-500 hover:text-red-700"
                    aria-label="Remove important date"
                  >
                    &times;
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={addImportantDate}
                className="mt-1 rounded-lg border border-emerald-400 px-3 py-1 text-sm text-emerald-700 hover:bg-emerald-50"
              >
                + Add important date
              </button>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-60"
            >
              {saving ? "Saving..." : "Save contact"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* =========================================================================
   MAIN PAGE
   ========================================================================= */

export default function ContactList() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [modalOpen, setModalOpen] = useState(false);


  // Categories for the filter dropdown + mapping category id -> name in the table.
  const [filterCategories, setFilterCategories] = useState([]);

  const loadFilterCategories = useCallback(async () => {
    try {
      const data = await apiGetCategories();
      setFilterCategories(data);
      return data;
    } catch (err) {
      console.error("Failed to load categories for filter", err);
      setFilterCategories([]);
      return [];
    }
  }, []);

  const loadContacts = useCallback(async (categoriesForMapping) => {
    setLoading(true);
    setErrorMsg("");
    try {
      const categoryNameById = Object.fromEntries(
        (categoriesForMapping || []).map((c) => [c.id, c.name])
      );
      const data = await apiGetContacts(categoryNameById);
      setContacts(data);
    } catch (err) {
      console.error(err);
      setErrorMsg("Couldn't load contacts. Try refreshing.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      const cats = await loadFilterCategories();
      await loadContacts(cats);
    })();
  }, [loadFilterCategories, loadContacts]);

  const handleCreate = async (form) => {
    await apiCreateContact(form);
    // POST only returns an id/message, not the full row, so refresh from
    // the server to pick up exactly what got persisted.
    const cats = await loadFilterCategories();
    await loadContacts(cats);
  };

  const filtered = contacts.filter((c) => {
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      c.name.toLowerCase().includes(q) ||
      c.mobile.toLowerCase().includes(q) ||
      (c.email || "").toLowerCase().includes(q);
    const matchesCategory = categoryFilter === "All categories" || c.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

    const [editcontact,seteditcontact] = useState(null);

  const Handleedit = async (id) =>
  {
    seteditcontact(id);
  }

  const Handledelete = async (id) =>
  {
    try{
      const delres = await api.delete(`/Conversation/${id}`)

      console.log(delres.data);
    }
    catch(err)
    {
      console.log(err);
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">

      {/* Edit modal */}

      {editcontact && (

        <EditContact

          conversationId={editcontact}

          onClose={() => seteditcontact(null)}

        />

      )}


      <div className="mx-auto max-w-7xl px-8 py-6">
        {/* Toolbar */}
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <div className="relative min-w-[260px] flex-1">
            <svg
              className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, email..."
              className="w-full rounded-lg border border-gray-200 bg-white py-2.5 pl-9 pr-3 text-sm outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
          >
            <option>All categories</option>
            {filterCategories.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>

          <button
            onClick={() => setModalOpen(true)}
            className="ml-auto flex items-center gap-1.5 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-800"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 5v14M5 12h14" />
            </svg>
            New contact
          </button>
        </div>

        {/* Table card */}
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/60 text-xs font-semibold uppercase tracking-wide text-gray-500">
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Mobile</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">DOB</th>
                <th className="px-6 py-3">Dates</th>
                <th className="px-6 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    Loading contacts...
                  </td>
                </tr>
              )}

              {!loading && errorMsg && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-red-500">
                    {errorMsg}
                  </td>
                </tr>
              )}

              {!loading && !errorMsg && filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    No contacts match your filters.
                  </td>
                </tr>
              )}

              {!loading &&
                !errorMsg &&
                filtered.map((c) => (
                  <tr key={c.id} className="border-b border-gray-50 last:border-0 hover:bg-gray-50/50">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-xs font-semibold text-emerald-700">
                          {initials(c.name)}
                        </div>
                        <div>
                          <div className="font-semibold text-gray-900">{c.name}</div>
                          {c.email && <div className="text-xs text-gray-500">{c.email}</div>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{c.mobile}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-600">
                        {c.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{formatDob(c.dob)}</td>
                    <td className="px-6 py-4">
                      {c.dates > 0 ? (
                        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600">
                          {c.dates} date(s)
                        </span>
                      ) : (
                        <span className="text-gray-300">—</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-3 text-gray-400">
                        <button onClick={()=>Handleedit(c.id)} className="hover:text-green-600" aria-label={`Edit ${c.name}`}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M12 20h9M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                          </svg>
                        </button>
                        <button onClick={()=>Handledelete(c.id)} className="hover:text-red-500" aria-label={`Delete ${c.name}`}>
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2m3 0-1 14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 6h16Z" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

      <NewContactModal open={modalOpen} onClose={() => setModalOpen(false)} onCreate={handleCreate} />
    </div>
  );
}