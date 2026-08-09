
import React, { useState, useEffect, useCallback } from "react";
import api from '../../../../api/axios';
import { useNavigate } from "react-router-dom";
import Recipients from "./Recipients";

function unwrap(res) {
  const body = res?.data;
  if (body && typeof body === "object" && "data" in body) return body.data;
  return body;
}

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

async function apiGetContacts(categoryNameById) {
  const res = await api.get("/Conversation");
  const list = unwrap(res);
  return Array.isArray(list)
    ? list.map((item) => mapConversationToContact(item, categoryNameById))
    : [];
}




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


export default function Broadcast() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All categories");
  const [modalOpen, setModalOpen] = useState(false);
const [selected, setSelected] = useState([]);
const navigate =useNavigate();




const onNext = () => {
  navigate("template", {
    state: {
      recipients: selected,
    },
  });
};

 const handleSelect = (contact, checked) => {
  if (checked) {
    setSelected((prev) => [
      ...prev,
      {
        id: contact.id,
        name: contact.name,
        mobile:contact.mobile,
      },
    ]);
  } else {
    setSelected((prev) => prev.filter((x) => x.id !== contact.id));
  }
};


useEffect(()=>console.log(selected));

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



    const allSelected =
  filtered.length > 0 &&
  filtered.every((c) => selected.some((s) => s.id === c.id));


  return (
    <div className="min-h-screen flex bg-gray-50 text-gray-900">

    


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
        </div>

        {/* Table card */}
        <div className="overflow-hidden rounded-xl border border-gray-100 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/60 text-xl font-semibold uppercase tracking-wide text-gray-900">
                <th className="px-6 py-3">Name</th>
                <th className="px-6 py-3">Mobile</th>
                <th className="px-6 py-3">Category</th>
                <th className="px-6 py-3">DOB</th>
                <th className="px-6 py-3">Dates</th>
                <th className="px-6 py-3">
  <input
    type="checkbox"
    className="h-7 w-7"
    checked={allSelected}
    onChange={(e) => {
      if (e.target.checked) {
        setSelected((prev) => {
          const map = new Map(prev.map((x) => [x.id, x]));

          filtered.forEach((c) => {
            map.set(c.id, {
              id: c.id,
              name: c.name,
              mobile: c.mobile,
            });
          });

          return [...map.values()];
        });
      } else {
        setSelected((prev) =>
          prev.filter(
            (x) => !filtered.some((c) => c.id === x.id)
          )
        );
      }
    }}
  />
</th>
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

<input
  type="checkbox"
  checked={selected.some((x) => x.id === c.id)}
  onChange={(e) => handleSelect(c, e.target.checked)}
  className="h-5 w-5"
/>



                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

<Recipients 
  recipients={selected}
  onNext={onNext}
  onClear={()=>setSelected([])}
  onRemove={(id) =>
    setSelected((prev) => prev.filter((x) => x.id !== id))
  }
/>
    </div>
  );
}