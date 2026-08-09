import { useEffect, useState } from "react";
import { X, Loader2, Plus, Trash2 } from "lucide-react";
import api from "../../../api/axios";

export default function UpdateConversation({
  open,
  onClose,
  conversation,
  onSave,
}) {
  const [form, setForm] = useState({
    customerName: "",
    email: "",
    dateOfBirth: "",
    conversationCategoryId: "",
  });

  const [categories, setCategories] = useState([]);
  const [importantDates, setImportantDates] = useState([]);

  const [showImportantDateForm, setShowImportantDateForm] =
    useState(false);

  const [newImportantDate, setNewImportantDate] = useState({
    name: "",
    date: "",
  });

  const [loading, setLoading] = useState(false);
  const [categoriesLoading, setCategoriesLoading] =
    useState(false);

  // ==========================
  // SET EXISTING DATA
  // ==========================

  useEffect(() => {
    if (conversation) {
      setForm({
        customerName: conversation.customerName || "",
        email: conversation.customerEmail || "",
        dateOfBirth: conversation.dateOfBirth || "",
        conversationCategoryId:
          conversation.conversationCategoryId || "",
      });

      setImportantDates(
        conversation.importantDates || []
      );
    }
  }, [conversation]);

  // ==========================
  // GET CATEGORIES
  // ==========================

  const getCategories = async () => {
    try {
      setCategoriesLoading(true);

      const response = await api.get(
        "/ConversationsCategorys"
      );

      setCategories(response.data.data || []);
    } catch (error) {
      console.error(
        "Failed to load categories:",
        error
      );
    } finally {
      setCategoriesLoading(false);
    }
  };

  useEffect(() => {
    if (open) {
      getCategories();
    }
  }, [open]);

  if (!open) return null;

  // ==========================
  // FORM CHANGE
  // ==========================

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // ==========================
  // ADD IMPORTANT DATE
  // ==========================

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

  // ==========================
  // REMOVE IMPORTANT DATE
  // ==========================

  const handleRemoveImportantDate = (index) => {
    setImportantDates((prev) =>
      prev.filter((_, i) => i !== index)
    );
  };

  // ==========================
  // UPDATE
  // ==========================

  const handleSubmit = async () => {
    try {
      setLoading(true);

      const payload = {
        customerName: form.customerName,

        email: form.email || null,

        dateOfBirth:
          form.dateOfBirth || null,

        conversationCategoryId: Number(
          form.conversationCategoryId
        ),

        importantDates: importantDates.map(
          (item) => ({
            name: item.name,
            date: item.date,
          })
        ),
      };

      console.log("Conversation ID:", conversation.id);
      console.log("Payload:", payload);

      await api.put(
        `/Conversation/${conversation.id}`,
        payload
      );

      await onSave?.();

      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="max-h-[95vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}

        <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white px-6 py-4">
          <h2 className="text-xl font-semibold text-gray-800">
            Update Conversation
          </h2>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 hover:bg-gray-100"
          >
            <X size={20} />
          </button>
        </div>

        {/* Body */}

        <div className="space-y-5 p-6">
          {/* Customer Name */}

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Customer Name
            </label>

            <input
              type="text"
              name="customerName"
              value={form.customerName}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-green-500"
              placeholder="Enter customer name"
            />
          </div>

          {/* Mobile */}

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Mobile
            </label>

            <input
              type="text"
              value={
                conversation?.customerPhone || ""
              }
              disabled
              className="w-full cursor-not-allowed rounded-lg border border-gray-300 bg-gray-50 px-4 py-2 text-gray-500 outline-none"
            />
          </div>

          {/* Email */}

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-green-500"
              placeholder="Enter email"
            />
          </div>

          {/* Category */}

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Category
            </label>

            <select
              name="conversationCategoryId"
              value={form.conversationCategoryId}
              onChange={handleChange}
              disabled={categoriesLoading}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 outline-none focus:border-green-500 disabled:bg-gray-50"
            >
              <option value="">
                {categoriesLoading
                  ? "Loading categories..."
                  : "Select category"}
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

          {/* Date of Birth */}

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Date of Birth
            </label>

            <input
              type="date"
              name="dateOfBirth"
              value={form.dateOfBirth}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-4 py-2 outline-none focus:border-green-500"
            />
          </div>

          {/* Important Dates */}

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Important Dates
            </label>

            {importantDates.length === 0 ? (
              <p className="mb-3 text-sm text-gray-400">
                No important dates added.
              </p>
            ) : (
              <div className="mb-4 space-y-2">
                {importantDates.map(
                  (item, index) => (
                    <div
                      key={`${item.name}-${index}`}
                      className="flex items-center justify-between rounded-lg border border-gray-200 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          {item.name}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {item.date}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          handleRemoveImportantDate(
                            index
                          )
                        }
                        className="rounded-lg p-2 text-gray-400 hover:bg-red-50 hover:text-red-500"
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  )
                )}
              </div>
            )}

            {/* Add Important Date Form */}

            {showImportantDateForm && (
              <div className="mb-3 space-y-3 rounded-lg border border-gray-200 bg-gray-50 p-4">
                <input
                  type="text"
                  placeholder="e.g. Anniversary"
                  value={newImportantDate.name}
                  onChange={(e) =>
                    setNewImportantDate(
                      (prev) => ({
                        ...prev,
                        name: e.target.value,
                      })
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 outline-none focus:border-green-500"
                />

                <input
                  type="date"
                  value={newImportantDate.date}
                  onChange={(e) =>
                    setNewImportantDate(
                      (prev) => ({
                        ...prev,
                        date: e.target.value,
                      })
                    )
                  }
                  className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 outline-none focus:border-green-500"
                />

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowImportantDateForm(
                        false
                      );

                      setNewImportantDate({
                        name: "",
                        date: "",
                      });
                    }}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-100"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    onClick={
                      handleAddImportantDate
                    }
                    className="rounded-lg bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700"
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
                className="flex items-center gap-2 rounded-lg border border-green-600 px-4 py-2 text-sm font-medium text-green-600 hover:bg-green-50"
              >
                <Plus size={17} />
                Add Important Date
              </button>
            )}
          </div>
        </div>

        {/* Footer */}

        <div className="sticky bottom-0 flex justify-end gap-3 border-t bg-white px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-gray-300 px-5 py-2 hover:bg-gray-100"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={loading}
            onClick={handleSubmit}
            className="flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700 disabled:opacity-60"
          >
            {loading && (
              <Loader2
                className="animate-spin"
                size={18}
              />
            )}

            {loading
              ? "Saving..."
              : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}