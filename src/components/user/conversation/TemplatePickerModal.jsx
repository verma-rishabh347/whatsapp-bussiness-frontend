

import { useEffect, useMemo, useRef, useState } from "react";
import {
  FileText,
  Search,
  Save,
  X,
  Loader2,
} from "lucide-react";
import api from "../../../api/axios";

function getTemplateSearchText(template = {}) {
  return [
    template.name,
    template.language,
    template.category,
    template.typeName,
    template.body,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();
}

export default function TemplatePickerModal({
  open,
  onClose,
  templates = [],
  conversationId,
  onTemplateSent,
}) {
  const [search, setSearch] = useState("");

  const [selectedTemplate, setSelectedTemplate] = useState(null);

  const [templateDetail, setTemplateDetail] = useState(null);

  const [detailLoading, setDetailLoading] = useState(false);

  const [detailError, setDetailError] = useState("");

  const [sending, setSending] = useState(false);

  const [variableValues, setVariableValues] = useState({});

  const [buttonValues, setButtonValues] = useState({});

  const [headerMediaUrl, setHeaderMediaUrl] = useState("");

  const detailRequestId = useRef(0);

  useEffect(()=>{console.log(conversationId)});

  useEffect(() => {
    if (!open) return;


    const originalOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [open]);

  const filteredTemplates = useMemo(() => {
    const keyword = search.trim().toLowerCase();

    if (!keyword) return templates;

    return templates.filter((template) =>
      getTemplateSearchText(template).includes(keyword)
    );
  }, [templates, search]);

  const resetStates = () => {
    setSelectedTemplate(null);

    setTemplateDetail(null);

    setVariableValues({});

    setButtonValues({});

    setHeaderMediaUrl("");

    setDetailLoading(false);

    setDetailError("");

    setSending(false);

    setSearch("");
  };

  const getPreviewBody = () => {
  if (!templateDetail?.body) return "";

  let text = templateDetail.body;

  (templateDetail.variables ?? []).forEach((variable) => {
    const value = variableValues[variable.index];

    text = text.replaceAll(
      variable.placeholder,
      value || variable.placeholder
    );
  });

  return text;
};

  const handleClosePicker = () => {
    detailRequestId.current++;

    resetStates();

    onClose?.();
  };


    const openTemplateDetails = async (template) => {
    if (!template?.id) return;

    const requestId = ++detailRequestId.current;

    try {
      setDetailLoading(true);
      setDetailError("");

      setSelectedTemplate(template);

      setTemplateDetail(null);

      setVariableValues({});

      setButtonValues({});

      setHeaderMediaUrl("");

      const res = await api.get(`/Templates/${template.id}`);

      if (requestId !== detailRequestId.current) return;

      const data = res.data?.data ?? res.data;
      console.log(data);

      setTemplateDetail(data);

      // Initialize variable values
      const vars = {};

      (data.variables ?? []).forEach((v) => {
        vars[v.index] = "";
      });

      setVariableValues(vars);

      // Initialize button values
      const btns = {};

      (data.buttons ?? []).forEach((b, index) => {
        btns[index + 1] = "";
      });

      setButtonValues(btns);
    } catch (err) {
      if (requestId !== detailRequestId.current) return;

      console.error(err);

      setDetailError("Unable to load template.");

      setTemplateDetail(null);
    } finally {
      if (requestId === detailRequestId.current) {
        setDetailLoading(false);
      }
    }
  };

  const handleVariableChange = (index, value) => {
    setVariableValues((prev) => ({
      ...prev,
      [index]: value,
    }));
  };

  const handleButtonChange = (sequence, value) => {
    setButtonValues((prev) => ({
      ...prev,
      [sequence]: value,
    }));
  };

  const handleSendTemplate = async () => {
    if (!templateDetail) return;

    try {
      setSending(true);

      const payload = {
        conversationId: conversationId,
        templateId: templateDetail.id,

       variables: (templateDetail.variables ?? []).map((v) => {
  const item = {
    index: v.index,
    value: variableValues[v.index] ?? "",
  };

  if (templateDetail.parameterFormat === "NAMED") {
    item.name = v.placeholder.replace("{{", "").replace("}}", "");
  }

  return item;
}),

        buttons: (templateDetail.buttons ?? []).map((b, index) => ({
          sequence: index + 1,
          value: buttonValues[index + 1] ?? "",
        })),

        headerMediaUrl:
          headerMediaUrl.trim() === ""
            ? null
            : headerMediaUrl,
      };

      console.log(payload);

      await api.post("/Message/template", payload);
      console.log(variableValues);

      onTemplateSent?.();


      handleClosePicker();
    } catch (err) {
      console.error(err);

      alert("Unable to send template.");
    } finally {
      setSending(false);
    }
  };
    if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">

      <div className="flex h-[85vh] w-full max-w-7xl overflow-hidden rounded-2xl bg-white shadow-2xl">

        {/* ---------------- LEFT PANEL ---------------- */}

        <div className="flex w-[380px] flex-col border-r border-gray-200 bg-white">

          <div className="flex items-center justify-between border-b border-gray-200 p-5">

            <div>

              <h2 className="text-xl font-semibold text-gray-900">
                Select Template
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Choose a template to preview.
              </p>

            </div>

            <button
              onClick={handleClosePicker}
              className="rounded-full p-2 transition hover:bg-gray-100"
            >
              <X size={18} />
            </button>

          </div>

          {/* Search */}

          <div className="border-b border-gray-200 p-4">

            <div className="flex items-center rounded-xl border border-gray-300 px-3">

              <Search
                size={18}
                className="text-gray-400"
              />

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search template..."
                className="h-11 flex-1 px-3 outline-none"
              />

            </div>

          </div>

          {/* Template List */}

          <div className="flex-1 overflow-y-auto">

            {filteredTemplates.length === 0 && (

              <div className="p-8 text-center text-gray-500">

                No Templates Found

              </div>

            )}

            {filteredTemplates.map((template) => {

              const active =
                selectedTemplate?.id === template.id;

              return (

                <button
                  key={template.id}
                  onClick={() => openTemplateDetails(template)}
                  className={`w-full border-b border-gray-100 p-4 text-left transition

                  ${
                    active
                      ? "bg-green-50"
                      : "hover:bg-gray-50"
                  }`}
                >

                  <div className="flex gap-3">

                    <div className="rounded-lg bg-green-100 w-12 text-center flex justify-center pt-7 p-2 text-green-600">

                      <FileText size={18} />

                    </div>

                    <div className="min-w-0 flex-1">

                      <div className="truncate font-semibold">

                        {template.name}

                      </div>

                      <div className="mt-1 text-xs text-gray-500">

                        {template.language}

                      </div>

                      <div className="mt-2 flex gap-2">

                        <span className="rounded-full bg-green-100 px-2 py-1 text-[11px] font-medium text-green-700">

                          {template.category}

                        </span>

                        <span className="rounded-full bg-blue-100 px-2 py-1 text-[11px] font-medium text-blue-700">

                          {template.typeName}

                        </span>

                      </div>

                    </div>

                  </div>

                </button>

              );

            })}

          </div>

        </div>

        {/* ---------------- RIGHT PANEL ---------------- */}

        <div className="flex flex-1 flex-col bg-[#f5f7f8]">
                    {/* Header */}

          <div className="border-b border-gray-200 bg-white p-5">

            <h2 className="text-xl font-semibold">
              Template Details
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Preview and fill template variables.
            </p>

          </div>

          <div className="flex-1 overflow-y-auto p-6">

            {!selectedTemplate ? (

              <div className="flex h-full items-center justify-center text-gray-400">

                Select a template

              </div>

            ) : detailLoading ? (

              <div className="flex h-full items-center justify-center">

                <Loader2
                  className="animate-spin"
                  size={35}
                />

              </div>

            ) : detailError ? (

              <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-red-600">

                {detailError}

              </div>

            ) : (

              <div className="rounded-2xl bg-white p-6 shadow">

                {/* Template Name */}

                <h2 className="text-2xl font-bold">

                  {templateDetail?.name}

                </h2>

                {/* Badges */}

                <div className="mt-3 flex flex-wrap gap-2">

                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">

                    {templateDetail?.category}

                  </span>

                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">

                    {templateDetail?.language}

                  </span>

                  <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold text-orange-700">

                    {templateDetail?.typeName}

                  </span>

                </div>

                {/* Body */}

                <div className="mt-6">

                  <h3 className="mb-2 font-semibold">

                    Message Preview

                  </h3>

                  <div className="rounded-xl bg-gray-100 p-4 whitespace-pre-wrap leading-7">

                    {templateDetail?.body}

                  </div>

                </div>

                {/* Variables */}

                {templateDetail?.variables?.length > 0 && (

                  <div className="mt-8">

                    <h3 className="mb-4 text-lg font-semibold">

                      Variables

                    </h3>

                    <div className="space-y-4">

                      {templateDetail.variables.map((variable) => (

                        <div key={variable.index}>

                          <label className="mb-2 block text-sm font-medium">

                            {variable.placeholder}

                          </label>

                          <input
                            type="text"
                            value={variableValues[variable.index] ?? ""}
                            onChange={(e) =>
                              handleVariableChange(
                                variable.index,
                                e.target.value
                              )
                            }
                            placeholder={`Enter value for ${variable.placeholder}`}
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-green-500"
                          />

                        </div>

                      ))}

                    </div>

                  </div>

                )}
                                {/* Header Media */}

                {templateDetail?.typeName === "IMAGE" ||
                templateDetail?.typeName === "VIDEO" ||
                templateDetail?.typeName === "DOCUMENT" ? (

                  <div className="mt-8">

                    <h3 className="mb-4 text-lg font-semibold">

                      Header Media

                    </h3>

                    <input
                      type="text"
                      value={headerMediaUrl}
                      onChange={(e) =>
                        setHeaderMediaUrl(e.target.value)
                      }
                      placeholder="Paste Image / Video / Document URL"
                      className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-500"
                    />

                  </div>

                ) : null}

                {/* Buttons */}

                {templateDetail?.buttons?.length > 0 && (

                  <div className="mt-8">

                    <h3 className="mb-4 text-lg font-semibold">

                      Buttons

                    </h3>

                    <div className="space-y-5">

                      {templateDetail.buttons.map((button, index) => (

                        <div
                          key={index}
                          className="rounded-xl border border-gray-200 p-4"
                        >

                          <div className="mb-2">

                            <span className="font-semibold">

                              {button.type}

                            </span>

                          </div>

                          <div className="mb-3 text-sm text-gray-600">

                            {button.text}

                          </div>

                          {button.url && (

                            <div className="mb-2 text-xs text-blue-600 break-all">

                              {button.url}

                            </div>

                          )}

                          {button.phoneNumber && (

                            <div className="mb-2 text-xs text-gray-600">

                              {button.phoneNumber}

                            </div>

                          )}

                          {button.example && (

                            <div className="mb-3 text-xs text-gray-500">

                              Example : {button.example}

                            </div>

                          )}

                          {(button.type === "URL" ||
                            button.type === "COPY_CODE") && (

                            <input
                              type="text"
                              value={buttonValues[index + 1] ?? ""}
                              onChange={(e) =>
                                handleButtonChange(
                                  index + 1,
                                  e.target.value
                                )
                              }
                              placeholder="Enter button value"
                              className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-500"
                            />

                          )}

                        </div>

                      ))}

                    </div>

                  </div>

                )}

              </div>

            )}

          </div>

          {/* Footer */}

          <div className="flex items-center justify-end gap-3 border-t border-gray-200 bg-white p-5">

            <button
              type="button"
              onClick={handleClosePicker}
              className="rounded-xl border border-gray-300 px-6 py-3 font-medium hover:bg-gray-100"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={!templateDetail || sending}
              onClick={handleSendTemplate}
              className="flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
            >
              {sending ? (
                <Loader2
                  size={18}
                  className="animate-spin"
                />
              ) : (
                <Save size={18} />
              )}

              {sending ? "Sending..." : "Send Template"}
            </button>

          </div>

        </div>

      </div>

    </div>

  );
}