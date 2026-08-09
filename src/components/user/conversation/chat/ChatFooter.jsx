import { useState } from "react";
import { Paperclip, Mic, Send, FileText, X } from "lucide-react";
import api from "../../../../api/axios";
import TemplatePickerModal from "../TemplatePickerModal";

function getTemplateBody(template = {}) {
  return (
    template.body ||
    template.templatebody ||
    template.content ||
    template.message ||
    ""
  );
}

export default function ChatFooter({
  conversationId,
  windowExpired,
  onMessageSent,
}) {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [openTemplates, setOpenTemplates] = useState(false);
  const [templates, setTemplates] = useState([]);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [loadingTemplates, setLoadingTemplates] = useState(false);

  const loadTemplates = async () => {
    try {
      setLoadingTemplates(true);

      const res = await api.get("/Templates");

      if (res.data?.succeeded) {
        const list = res.data.data ?? [];
        setTemplates(list);
        setOpenTemplates(true);
        return;
      }

      setTemplates([]);
      setOpenTemplates(true);
    } catch (err) {
      console.error("Failed to load templates:", err);
      setTemplates([]);
      setOpenTemplates(true);
    } finally {
      setLoadingTemplates(false);
    }
  };

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    setMessage(getTemplateBody(template));
  };

  const sendMessage = async (content) => {
    const finalMessage = (content ?? message).trim();

    if (!conversationId || !finalMessage || sending) return;

    try {
      setSending(true);

      const res = await api.post("/Message/text", {
        conversationId,
        content: finalMessage,
      });

      if (res.data.succeeded) {
        setMessage("");
        setSelectedTemplate(null);
        onMessageSent?.();
      }
    } catch (err) {
      console.log(err);
    } finally {
      setSending(false);
    }
  };

  const openTemplatePicker = () => {
    loadTemplates();
  };

  return (
    <div className="sticky bottom-0 border-t border-gray-200 bg-[#f5f5f5] p-4">
      <TemplatePickerModal
        open={openTemplates}
        onClose={() => setOpenTemplates(false)}
        conversationId={conversationId}
        templates={templates}
        onSelect={handleTemplateSelect}
      />

      {windowExpired ? (
        <div className="flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1 rounded-xl border border-yellow-300 bg-yellow-50 px-5 py-4">
            <p className="text-sm font-medium text-yellow-800">
              Template messages only. Choose a template to continue.
            </p>

            {selectedTemplate ? (
              <p className="mt-2 truncate text-sm text-yellow-900">
                Selected: {selectedTemplate.name || "Untitled template"}
              </p>
            ) : null}
          </div>

          <button
            type="button"
            onClick={
              selectedTemplate
                ? () => sendMessage(getTemplateBody(selectedTemplate))
                : openTemplatePicker
            }
            disabled={loadingTemplates || sending}
            className="inline-flex items-center gap-3 rounded-2xl bg-green-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {selectedTemplate ? <Send size={18} /> : <FileText size={18} />}
            {selectedTemplate ? "Send Template" : loadingTemplates ? "Loading..." : "Choose Template"}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {selectedTemplate ? (
            <div className="flex items-center justify-between gap-3 rounded-xl border border-green-200 bg-green-50 px-4 py-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-green-700">
                  Template selected
                </p>
                <p className="truncate text-sm font-medium text-green-900">
                  {selectedTemplate.name || "Untitled template"}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedTemplate(null)}
                className="rounded-full p-2 text-green-700 hover:bg-green-100"
                aria-label="Clear template"
                title="Clear template"
              >
                <X size={16} />
              </button>
            </div>
          ) : null}

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={openTemplatePicker}
              disabled={loadingTemplates}
              className="rounded-xl border border-green-600 px-4 py-2 font-medium text-green-600 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loadingTemplates ? "Loading..." : "Template"}
            </button>

            

            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  sendMessage();
                }
              }}
              placeholder="Type a message"
              className="h-13 flex-1 rounded-2xl bg-white px-6 text-lg outline-none"
            />

           
              <button
                type="button"
                disabled={sending}
                onClick={() => sendMessage()}
                className="flex h-13 w-13 items-center justify-center rounded-full bg-green-600 text-white hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                aria-label="Send message"
                title="Send message"
              >
                <Send size={22} />
              </button>
            
            
          </div>
        </div>
      )}
    </div>
  );
}
