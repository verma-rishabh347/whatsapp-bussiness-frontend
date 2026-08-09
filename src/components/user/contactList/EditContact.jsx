
import { useEffect, useState } from "react";
import { X, Plus, Trash2 } from "lucide-react";
import api from "../../../api/axios";

const EditContact = ({ conversationId, onClose }) => {
  const [formData, setFormData] = useState({
    customerName: "",
    customerPhone: "",
    email: "",
    conversationCategoryId: "",
    dateOfBirth: "",
  });

  const [categories, setCategories] = useState([]);
  const [importantDates, setImportantDates] = useState([]);

  const [showImportantDateForm, setShowImportantDateForm] =
    useState(false);

  const [newImportantDate, setNewImportantDate] = useState({
    name: "",
    date: "",
  });

  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");

  // ============================
  // GET CONTACT
  // ============================

  const getContact = async () => {
    try {
      const response = await api.get(
        `/Conversation/${conversationId}`
      );

      const data = response.data.data;

      setFormData({
        customerName: data.customerName || "",
        customerPhone: data.customerPhone || "",
        email: data.customerEmail || "",
        conversationCategoryId:
          data.conversationCategoryId || "",
        dateOfBirth: data.dateOfBirth || "",
      });

      setImportantDates(data.importantDates || []);
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          "Failed to load contact."
      );
    }
  };

  // ============================
  // GET CATEGORIES
  // ============================

  const getCategories = async () => {
    try {
      const response = await api.get(
        "/ConversationsCategorys"
      );

      setCategories(response.data.data || []);
    } catch (err) {
      console.error("Failed to load categories", err);
    }
  };

  // ============================
  // LOAD DATA
  // ============================

  useEffect(() => {
    const loadData = async () => {
      if (!conversationId) return;

      try {
        setLoading(true);

        await Promise.all([
          getContact(),
          getCategories(),
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [conversationId]);

  // ============================
  // INPUT CHANGE
  // ============================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // ============================
  // ADD IMPORTANT DATE
  // ============================

  const handleAddImportantDate = () => {
    if (
      !newImportantDate.name.trim() ||
      !newImportantDate.date
    ) {
      return;
    }

    setImportantDates((prev) => [
      ...prev,
      {
        name: newImportantDate.name.trim(),
        date: newImportantDate.date,
      },
    ]);

    setNewImportantDate({
      name: "",
      date: "",
    });

    setShowImportantDateForm(false);
  };

  // ============================
  // REMOVE IMPORTANT DATE
  // ============================

  const handleRemoveImportantDate = (index) => {
    setImportantDates((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // ============================
  // UPDATE CONTACT API
  // ============================

  const updateContact = async () => {
    const payload = {
      conversationId: Number(conversationId),

      customerName:
        formData.customerName.trim() || null,

      email:
        formData.email.trim() || null,

      dateOfBirth:
        formData.dateOfBirth || null,

      conversationCategoryId: Number(
        formData.conversationCategoryId
      ),

      importantDates: importantDates.map((item) => ({
        name: item.name,
        date: item.date,
      })),
    };

    return await api.put(
      `/Conversation/${conversationId}`,
      payload
    );
  };

  // ============================
  // SUBMIT
  // ============================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.conversationCategoryId) {
      setError("Please select a category.");
      return;
    }

    try {
      setUpdating(true);
      setError("");

      await updateContact();

      onClose();
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
          err.response?.data?.errors?.[0] ||
          "Failed to update contact."
      );
    } finally {
      setUpdating(false);
    }
  };

  // ============================
  // LOADING
  // ============================

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
        <div className="rounded-xl bg-white px-8 py-6 shadow-xl">
          Loading contact...
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="max-h-[95vh] w-full max-w-2xl overflow-y-auto rounded-[28px] bg-white shadow-2xl">

        {/* HEADER */}

        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-200 bg-white px-8 py-6">
          <h2 className="text-2xl font-semibold text-slate-900">
            Edit contact
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700"
          >
            <X size={25} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 px-8 py-7"
        >

          {/* ERROR */}

          {error && (
            <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* NAME */}

          <div>
            <label className="mb-2 block text-base font-medium text-slate-700">
              Name
            </label>

            <input
              type="text"
              name="customerName"
              value={formData.customerName}
              onChange={handleChange}
              placeholder="Full name"
              className="w-full rounded-xl border border-gray-200 px-5 py-3.5 outline-none focus:border-emerald-500"
            />
          </div>

          {/* MOBILE */}

          <div>
            <label className="mb-2 block text-base font-medium text-slate-700">
              Mobile
            </label>

            <input
              type="text"
              value={formData.customerPhone}
              disabled
              className="w-full cursor-not-allowed rounded-xl border border-gray-200 bg-gray-50 px-5 py-3.5 text-gray-500"
            />
          </div>

          {/* EMAIL */}

          <div>
            <label className="mb-2 block text-base font-medium text-slate-700">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              className="w-full rounded-xl border border-gray-200 px-5 py-3.5 outline-none focus:border-emerald-500"
            />
          </div>

          {/* CATEGORY */}

          <div>
            <label className="mb-2 block text-base font-medium text-slate-700">
              Category
            </label>

            <select
              name="conversationCategoryId"
              value={formData.conversationCategoryId}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-200 bg-white px-5 py-3.5 outline-none focus:border-emerald-500"
            >
              <option value="">
                Select category
              </option>

              {categories.map((category) => (
                <option
                  key={category.id}
                  value={category.id}
                >
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          {/* DATE OF BIRTH */}

          <div>
            <label className="mb-2 block text-base font-medium text-slate-700">
              Date of birth
            </label>

            <input
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-200 px-5 py-3.5 outline-none focus:border-emerald-500"
            />
          </div>

          {/* IMPORTANT DATES */}

          <div>
            <label className="mb-2 block text-base font-medium text-slate-700">
              Important dates
            </label>

            {importantDates.length === 0 && (
              <p className="mb-4 text-sm text-gray-400">
                No important dates added.
              </p>
            )}

            {importantDates.length > 0 && (
              <div className="mb-4 space-y-2">
                {importantDates.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-xl border border-gray-200 px-4 py-3"
                  >
                    <div>
                      <p className="font-medium text-gray-800">
                        {item.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        {item.date}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        handleRemoveImportantDate(index)
                      }
                      className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-500"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* NEW IMPORTANT DATE */}

            {showImportantDateForm && (
              <div className="mb-4 space-y-3 rounded-xl border border-gray-200 bg-gray-50 p-4">
                <input
                  type="text"
                  placeholder="e.g. Anniversary"
                  value={newImportantDate.name}
                  onChange={(e) =>
                    setNewImportantDate((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-emerald-500"
                />

                <input
                  type="date"
                  value={newImportantDate.date}
                  onChange={(e) =>
                    setNewImportantDate((prev) => ({
                      ...prev,
                      date: e.target.value,
                    }))
                  }
                  className="w-full rounded-lg border border-gray-200 bg-white px-4 py-3 outline-none focus:border-emerald-500"
                />

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setShowImportantDateForm(false)
                    }
                    className="rounded-lg border px-4 py-2"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={handleAddImportantDate}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-white"
                  >
                    Add
                  </button>
                </div>
              </div>
            )}

            {!showImportantDateForm && (
              <button
                type="button"
                onClick={() =>
                  setShowImportantDateForm(true)
                }
                className="flex items-center gap-2 rounded-xl border border-emerald-500 px-4 py-2.5 font-medium text-emerald-700 hover:bg-emerald-50"
              >
                <Plus size={18} />
                Add important date
              </button>
            )}
          </div>

          {/* BUTTONS */}

          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-gray-200 px-6 py-3 font-medium text-slate-700 hover:bg-gray-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={updating}
              className="rounded-xl bg-emerald-700 px-7 py-3 font-medium text-white hover:bg-emerald-800 disabled:opacity-60"
            >
              {updating
                ? "Updating..."
                : "Update contact"}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};

export default EditContact;