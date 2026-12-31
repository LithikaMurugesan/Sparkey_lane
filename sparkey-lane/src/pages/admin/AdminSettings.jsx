
import { useEffect, useState } from "react";
import { Save, RefreshCw, MessageCircle, Globe } from "lucide-react";
import {
  getAdminSettings,
  updateAdminSettings,
} from "../../services/adminSettingsService";

const AdminSettings = () => {
  const [formData, setFormData] = useState({
    whatsappNumber: "",
    instagramUrl: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const data = await getAdminSettings();

        setFormData({
          whatsappNumber: data.whatsappNumber || "",
          instagramUrl: data.instagramUrl || "",
        });
      } catch (err) {
        setError(err.message || "Failed to load settings.");
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const updated = await updateAdminSettings({
        whatsappNumber: formData.whatsappNumber.trim(),
        instagramUrl: formData.instagramUrl.trim(),
      });

      setFormData({
        whatsappNumber: updated.whatsappNumber,
        instagramUrl: updated.instagramUrl,
      });

      setSuccess("Business settings updated successfully.");
    } catch (err) {
      setError(err.message || "Failed to update settings.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="py-10 text-center text-gray-500">Loading settings...</p>;
  }

  return (
    <div className="max-w-3xl space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">
          Business Settings
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          Manage the contact details displayed on your customer website.
        </p>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {success && (
        <p className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
          {success}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <div>
          <label
            htmlFor="whatsappNumber"
            className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700"
          >
            <MessageCircle size={18} />
            WhatsApp Number
          </label>

          <input
            id="whatsappNumber"
            name="whatsappNumber"
            type="tel"
            value={formData.whatsappNumber}
            onChange={handleChange}
            placeholder="919342827474"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#684c43]"
          />

          <p className="mt-2 text-xs text-gray-500">
            Include country code without + or spaces. Example: 919342827474
          </p>
        </div>

        <div>
          <label
            htmlFor="instagramUrl"
            className="mb-2 flex items-center gap-2 text-sm font-medium text-gray-700"
          >
           <Globe size={18} />
            Instagram Profile URL
          </label>

          <input
            id="instagramUrl"
            name="instagramUrl"
            type="url"
            value={formData.instagramUrl}
            onChange={handleChange}
            placeholder="https://www.instagram.com/SPARKEY.LANE/"
            required
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-[#684c43]"
          />
        </div>

        <div className="border-t border-gray-100 pt-5">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-lg bg-[#684c43] px-5 py-3 text-sm font-medium text-white hover:bg-[#513a33] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <RefreshCw size={17} className="animate-spin" />
            ) : (
              <Save size={17} />
            )}
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdminSettings;
