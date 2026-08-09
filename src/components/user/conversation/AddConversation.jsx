import { useState, useEffect } from "react";
import api from "../../../api/axios";

const AddConversation = ({
  open,
  onClose,
  refreshConversations,
}) => {
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [conversationCategoryId, setConversationCategoryId] = useState("");
  const [importantDates, setImportantDates] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch categories when modal opens
  useEffect(() => {
    if (!open) return;
    const fetchCategories = async () => {
      try {
        const res = await api.get("/ConversationsCategorys");
        setCategories(res.data?.data ?? res.data ?? []);
      } catch (err) {
        console.error("Failed to load categories", err);
        setCategories([]);
      }
    };
    fetchCategories();
    setCustomerPhone("");
    setCustomerName("");
    setEmail("");
    setDateOfBirth("");
    setConversationCategoryId("");
    setImportantDates([]);
  }, [open]);

  if (!open) return null;

  const createConversation = async () => {
    if (!customerPhone.trim()) {
      alert("Please enter mobile number");
      return;
    }
    if (!customerName.trim()) {
      alert("Please enter customer name");
      return;
    }
    if (!conversationCategoryId) {
      alert("Please select a category");
      return;
    }

    const invalidDate = importantDates.find((d) => !d.label.trim() || !d.date);
    if (invalidDate) {
      alert("Please fill name and date for all important dates");
      return;
    }

    try {
      setLoading(true);
      await api.post("/Conversation", {
        customerPhone,
        customerName,
        email,
        dateOfBirth,
        conversationCategoryId: Number(conversationCategoryId),
        importantDates: importantDates.map((d) => ({
          name: d.label,
          date: d.date,
        })),
      });
      // Reset state after success
      setCustomerPhone("");
      setCustomerName("");
      setEmail("");
      setDateOfBirth("");
      setConversationCategoryId("");
      setImportantDates([]);
      if (refreshConversations) {
        refreshConversations();
      }
      onClose();
    } catch (err) {
      console.log(err);
      console.log(err.response);
      alert(err?.response?.data?.message || "Failed to create conversation");
    } finally {
      setLoading(false);
    }
  };

  const handleImportantDateChange = (idx, field, value) => {
    setImportantDates((prev) =>
      prev.map((item, i) =>
        i === idx ? { ...item, [field]: value } : item
      )
    );
  };

  const addImportantDate = () => {
    setImportantDates((prev) => [
      ...prev,
      { label: "", date: "" },
    ]);
  };

  const removeImportantDate = (idx) => {
    setImportantDates((prev) => prev.filter((_, i) => i !== idx));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-blue-950/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-gray-200">
        <div className="flex items-center justify-between px-8 py-6 border-b bg-gradient-to-r from-blue-700 to-blue-500 rounded-t-3xl">
          <div>
            <h2 className="text-2xl font-bold text-white">Add Conversation</h2>
            <p className="text-blue-100 text-sm mt-1">Create a new WhatsApp contact with categories and important dates.</p>
          </div>
          <button
            onClick={onClose}
            className="text-white text-3xl leading-none hover:opacity-80"
          >
            &times;
          </button>
        </div>

        <div className="p-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-5">
            <div>
              <label className="text-sm text-gray-600">
                Mobile Number
              </label>

              <input
                type="text"
                placeholder="Enter Mobile Number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="mt-2 w-full h-11 border rounded-xl px-3 outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">
                Customer Name
              </label>
              <input
                type="text"
                placeholder="Enter Customer Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="mt-2 w-full h-11 border rounded-xl px-3 outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">
                Email
              </label>
              <input
                type="email"
                placeholder="Enter Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full h-11 border rounded-xl px-3 outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            <div>
              <label className="text-sm text-gray-600">
                Date of Birth
              </label>
              <input
                type="date"
                value={dateOfBirth}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="mt-2 w-full h-11 border rounded-xl px-3 outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-sm text-gray-600">
                Category
              </label>
              <select
                value={conversationCategoryId}
                onChange={(e) => setConversationCategoryId(e.target.value)}
                className="mt-2 w-full h-11 border rounded-xl px-3 outline-none focus:ring-2 focus:ring-teal-500"
              >
                <option value="">Select category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
              {categories.length === 0 && (
                <span className="text-xs text-gray-400">No categories</span>
              )}
            </div>

            <div>
              <label className="text-sm text-gray-600">
                Important Dates
              </label>
              <div className="space-y-2 mt-2">
                {importantDates.length === 0 && (
                  <div className="text-xs text-gray-400">No important dates added.</div>
                )}
                {importantDates.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      placeholder="Name (e.g. Birthday, Anniversary)"
                      value={item.label}
                      onChange={(e) =>
                        handleImportantDateChange(idx, "label", e.target.value)
                      }
                      className="border rounded-xl px-2 h-9 flex-1"
                    />
                    <input
                      type="date"
                      value={item.date}
                      onChange={(e) =>
                        handleImportantDateChange(idx, "date", e.target.value)
                      }
                      className="border rounded-xl px-2 h-9"
                    />
                    <button
                      type="button"
                      onClick={() => removeImportantDate(idx)}
                      className="text-red-500 hover:text-red-700 text-lg px-2"
                      title="Remove"
                    >
                      &times;
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addImportantDate}
                  className="mt-1 px-3 py-1 rounded-xl border border-teal-400 text-teal-700 hover:bg-teal-50 text-sm"
                >
                  Add Important Date
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 flex justify-end gap-3 pt-6 border-t mt-4">
            <button
              onClick={onClose}
              className="px-5 py-2 rounded-xl border hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              onClick={createConversation}
              disabled={loading}
              className="px-5 py-2 rounded-xl bg-teal-600 text-white hover:bg-teal-700 disabled:opacity-50"
            >
              {loading ? "Creating..." : "Create Conversation"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddConversation;