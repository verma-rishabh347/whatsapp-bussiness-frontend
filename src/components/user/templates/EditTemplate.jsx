import { useEffect, useState } from "react";
import { X, Loader2 } from "lucide-react";
import api from "../../../api/axios";

const EditTemplate = ({ id, editopen, EditTemplateclose }) => {
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    name: "",
    yourCategoryId: "",
    metaCategory: "",
    language: "",
    body: "",
  });

  const [categories, setCategories] = useState([]);

  useEffect(() => {
    if (editopen && id) {
      getTemplate();
      getCategories();
    }
  }, [editopen, id]);

  const getTemplate = async () => {
    try {
      setLoading(true);

      const res = await api.get(`/Templates/${id}`);
      console.log(res.data);

      const data = res.data.data;

      setForm({
        name: data.name,
        yourCategoryId: data.templateCategoryId,
        metaCategory: data.typeName,
        language: data.language,
        body: data.body ?? "",
        
      });
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const getCategories = async () => {
    try {
      const res = await api.get("/TemplatesCategory");
      setCategories(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleUpdate = async () => {
    try {
      setLoading(true);

      await api.put(`/Templates/${id}`, {
        templateCategoryId:  Number(form.yourCategoryId),
      });
      console.log({

  templateId: id,

  templateCategoryId: form.yourCategoryId,

});

      EditTemplateclose();
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (!editopen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-xl w-full max-w-5xl">

        {/* Header */}
        <div className="flex justify-between items-center border-b px-8 py-5">
          <h2 className="text-3xl font-bold">Edit template</h2>

          <button onClick={EditTemplateclose}>
            <X size={28} />
          </button>
        </div>

        {loading ? (
          <div className="flex justify-center py-24">
            <Loader2 className="animate-spin h-8 w-8 text-green-600" />
          </div>
        ) : (
          <>
            <div className="p-8 space-y-6">

              {/* Row 1 */}
              <div className="grid grid-cols-2 gap-6">

                <div>
                  <label className="font-semibold mb-2 block">
                    Template name
                  </label>

                  <input
                    value={form.name}
                    readOnly
                    className="w-full border rounded-lg p-3 bg-gray-100"
                  />
                </div>

                
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-3 gap-6">

                {/* ONLY EDITABLE FIELD */}
                <div>
                  <label className="font-semibold mb-2 block">
                    Your category
                  </label>

                  <select
                    value={form.yourCategoryId}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        yourCategoryId: e.target.value,
                      })
                    }
                    className="w-full border rounded-lg p-3"
                  >
                    <option value="">Select Category</option>

                    {categories.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="font-semibold mb-2 block">
                    Meta category
                  </label>

                  <input
                    value={form.metaCategory}
                    readOnly
                    className="w-full border rounded-lg p-3 bg-gray-100"
                  />
                </div>

                <div>
                  <label className="font-semibold mb-2 block">
                    Language
                  </label>

                  <input
                    value={form.language}
                    readOnly
                    className="w-full border rounded-lg p-3 bg-gray-100"
                  />
                </div>
              </div>

              

              {/* Body */}
              <div>
                <label className="font-semibold mb-2 block">
                  Body
                </label>

                <textarea
                  rows={6}
                  value={form.body}
                  readOnly
                  className="w-full border rounded-lg p-3 bg-gray-100 resize-none"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="border-t px-8 py-5 flex justify-end gap-3">
              <button
                onClick={EditTemplateclose}
                className="border px-6 py-2 rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleUpdate}
                className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700"
              >
                Save
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default EditTemplate;