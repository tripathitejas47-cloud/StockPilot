
import { useEffect, useState } from "react";
import axios from "axios";
import { Store, Settings as SettingsIcon, Save } from "lucide-react";

function Settings() {
  const [store, setStore] = useState({
    storeName: "",
    email: "",
    currency: "INR (₹)",
    lowStockLimit: 5,
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const response = await axios.get(
          "http://localhost:5000/api/settings"
        );

        setStore(response.data.settings);
      } catch (error) {
        console.error("Failed to fetch settings:", error);
        alert("Unable to load settings.");
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStore((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const response = await axios.put(
        "http://localhost:5000/api/settings",
        {
          ...store,
          lowStockLimit: Number(store.lowStockLimit),
        }
      );

      setStore(response.data.settings);
      alert("Settings saved successfully!");
    } catch (error) {
      console.error("Failed to save settings:", error);
      alert(error.response?.data?.message || "Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <p className="text-gray-500">Loading settings...</p>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-800">
          Application Settings
        </h2>
        <p className="text-gray-500 mt-1">
          Manage your store and application preferences.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <Store className="text-blue-600" />
            <h3 className="font-semibold text-lg">Store Information</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-2">
                Store Name
              </label>
              <input
                name="storeName"
                value={store.storeName}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Admin Email
              </label>
              <input
                type="email"
                name="email"
                value={store.email}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
              />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center gap-3 mb-6">
            <SettingsIcon className="text-blue-600" />
            <h3 className="font-semibold text-lg">Preferences</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium mb-2">
                Currency
              </label>
              <select
                name="currency"
                value={store.currency}
                onChange={handleChange}
                className="w-full border rounded-lg p-3"
              >
                <option>INR (₹)</option>
                <option>USD ($)</option>
                <option>EUR (€)</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Low Stock Alert Limit
              </label>
              <input
                type="number"
                min="0"
                name="lowStockLimit"
                value={store.lowStockLimit}
                onChange={handleChange}
                required
                className="w-full border rounded-lg p-3"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50"
        >
          <Save size={18} />
          {saving ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </div>
  );
}

export default Settings;
