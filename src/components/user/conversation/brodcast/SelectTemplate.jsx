import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../../../api/axios";

const SelectTemplate = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Broadcast page se recipients aayenge
  const selectedRecipients = location.state?.recipients || [];

  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    handleGetTemplates();
  }, []);


  const handleGetTemplates = async () => {
    try {
      const res = await api.get("/Templates");
      setTemplates(res.data.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  const handleNext = () => {
  
    navigate("../preview", {
      state: {
        recipients: selectedRecipients,
        templateid: selectedTemplate.id,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Top Info */}
      <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
        <p className="text-lg text-gray-700">
          <span className="font-bold">{selectedRecipients.length}</span>{" "}
          recipient(s) selected. Choose an{" "}
          <span className="font-bold">approved</span> template.
        </p>
      </div>

      {/* Templates */}
      {loading ? (
        <div className="text-center text-gray-500">Loading templates...</div>
      ) : templates.length === 0 ? (
        <div className="text-center text-gray-500">
          No templates found.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {templates.map((template) => (
            <div
              key={template.id}
              onClick={() => setSelectedTemplate(template)}
              className={`cursor-pointer rounded-2xl border bg-white p-5 transition-all
                ${
                  selectedTemplate?.id === template.id
                    ? "border-emerald-500 ring-2 ring-emerald-200"
                    : "border-gray-200 hover:border-emerald-300 hover:shadow-md"
                }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-bold">{template.name}</h2>

                  <div className="mt-2 flex gap-2">
                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs">
                      {template.status}
                    </span>

                    <span className="rounded-full bg-gray-100 px-3 py-1 text-xs">
                      {template.language}
                    </span>
                  </div>
                </div>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold
                  ${
                    template.category === "MARKETING"
                      ? "bg-purple-100 text-purple-700"
                      : template.category === "UTILITY"
                      ? "bg-blue-100 text-blue-700"
                      : "bg-green-100 text-green-700"
                  }`}
                >
                  {template.category}
                </span>
              </div>

              <p className="mt-5 line-clamp-3 text-gray-600">
                {template.body}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="mt-10 flex justify-between">
        <button
          onClick={handleBack}
          className="rounded-xl border border-gray-300 px-6 py-3 hover:bg-gray-100"
        >
          ← Back
        </button>

        <button
          disabled={!selectedTemplate}
          onClick={handleNext}
          className={`rounded-xl px-8 py-3 font-semibold text-white
          ${
            selectedTemplate
              ? "bg-emerald-600 hover:bg-emerald-700"
              : "cursor-not-allowed bg-emerald-300"
          }`}   
        >
          Next: Preview →
        </button>
      </div>
    </div>
  );
};

export default SelectTemplate;