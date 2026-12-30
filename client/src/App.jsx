
import Products from "./components/Products";
import Orders from "./components/Orders";
import Analytics from "./components/Analytics";
import SettingsPage from "./components/Settings";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  ChartNoAxesCombined,
  Settings,
  Bell,
  Search,
} from "lucide-react";

import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [orders, setOrders] = useState([]);
  const [lowStockProducts, setLowStockProducts] = useState([]);

  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    lowStockCount: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const dashboardResponse = await axios.get(
          "http://localhost:5000/api/dashboard/stats"
        );

        setStats(dashboardResponse.data.stats);
        setLowStockProducts(
          dashboardResponse.data.lowStockProducts || []
        );

        const ordersResponse = await axios.get(
          "http://localhost:5000/api/orders"
        );

        setOrders(ordersResponse.data.orders || []);
      } catch (err) {
        console.error("Dashboard error:", err);
        setError("Unable to load dashboard data. Please check the backend.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 flex">

      {/* Sidebar */}
      <aside className="w-64 shrink-0 bg-slate-900 text-white min-h-screen p-6">

        <h1 className="text-2xl font-bold mb-10">
          Stock<span className="text-blue-400">Pilot</span>
        </h1>

        <nav className="space-y-3">

          <button
            onClick={() => setActivePage("Dashboard")}
            className={`w-full flex items-center gap-3 p-3 rounded-lg ${
              activePage === "Dashboard"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </button>

          <button
            onClick={() => setActivePage("Products")}
            className={`w-full flex items-center gap-3 p-3 rounded-lg ${
              activePage === "Products"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <Package size={20} />
            Products
          </button>

          <button
            onClick={() => setActivePage("Orders")}
            className={`w-full flex items-center gap-3 p-3 rounded-lg ${
              activePage === "Orders"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <ShoppingCart size={20} />
            Orders
          </button>

          <button
            onClick={() => setActivePage("Analytics")}
            className={`w-full flex items-center gap-3 p-3 rounded-lg ${
              activePage === "Analytics"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <ChartNoAxesCombined size={20} />
            Analytics
          </button>

          <button
            onClick={() => setActivePage("Settings")}
            className={`w-full flex items-center gap-3 p-3 rounded-lg ${
              activePage === "Settings"
                ? "bg-blue-600 text-white"
                : "text-slate-300 hover:bg-slate-800"
            }`}
          >
            <Settings size={20} />
            Settings
          </button>

        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 p-6 md:p-8">
{activePage === "Settings" && <SettingsPage />}       
        {/* Header */}
        <header className="flex justify-between items-center mb-8">

          <div>
            <h2 className="text-2xl font-bold text-slate-800">
              {activePage}
            </h2>
<p className="text-slate-500 mt-1">
  {activePage === "Dashboard"
    ? "Welcome to StockPilot Inventory Management"
    : activePage === "Settings"
    ? "Manage your store and application preferences."
    : `Manage your ${activePage.toLowerCase()} here.`}
</p>
          </div>

          <div className="flex items-center gap-4">

            <button className="p-2 bg-white rounded-lg shadow-sm">
              <Bell size={20} />
            </button>

            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              SP
            </div>
             
          </div>
        </header>

        {/* Dashboard Page */}
        {activePage === "Dashboard" && (
          <>
            {/* Search */}
            <div className="mb-8 flex items-center bg-white p-3 rounded-xl shadow-sm max-w-md">
              <Search size={20} className="text-slate-400" />

              <input
                type="text"
                placeholder="Search products, orders..."
                className="ml-3 outline-none w-full"
              />
            </div>

            {/* Error Message */}
            {error && (
              <p className="text-red-600 bg-red-50 p-3 rounded-lg mb-4">
                {error}
              </p>
            )}

            {/* Dashboard Statistics */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <Package className="text-blue-600 mb-4" size={28} />
                <p className="text-slate-500">Total Products</p>
                <h3 className="text-3xl font-bold mt-2">
                  {loading ? "..." : stats.totalProducts}
                </h3>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <ShoppingCart className="text-green-600 mb-4" size={28} />
                <p className="text-slate-500">Total Orders</p>
                <h3 className="text-3xl font-bold mt-2">
                  {loading ? "..." : stats.totalOrders}
                </h3>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <ChartNoAxesCombined className="text-purple-600 mb-4" size={28} />
                <p className="text-slate-500">Total Revenue</p>
                <h3 className="text-3xl font-bold mt-2">
                  {loading
                    ? "..."
                    : "₹" + stats.totalRevenue.toLocaleString("en-IN")}
                </h3>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm">
                <Bell className="text-red-600 mb-4" size={28} />
                <p className="text-slate-500">Low Stock Items</p>
                <h3 className="text-3xl font-bold mt-2">
                  {loading ? "..." : stats.lowStockCount}
                </h3>
              </div>

            </div>

            {/* Orders and Inventory Section */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

              {/* Recent Orders */}
              <div className="bg-white p-6 rounded-xl shadow-sm overflow-x-auto">

                <h3 className="text-lg font-bold text-slate-800 mb-4">
                  Recent Orders
                </h3>

                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b text-slate-500 text-sm">
                      <th className="py-3">Customer</th>
                      <th className="py-3">Amount</th>
                      <th className="py-3">Status</th>
                      <th className="py-3">Date</th>
                    </tr>
                  </thead>

                  <tbody>
                    {loading ? (
                      <tr>
                        <td colSpan="4" className="py-5 text-center">
                          Loading orders...
                        </td>
                      </tr>
                    ) : orders.length === 0 ? (
                      <tr>
                        <td colSpan="4" className="py-5 text-center text-slate-500">
                          No orders found.
                        </td>
                      </tr>
                    ) : (
                      orders.slice(0, 5).map((order) => (
                        <tr key={order._id} className="border-b text-sm">
                          <td className="py-4 font-medium">
                            {order.customerName}
                          </td>

                          <td className="py-4">
                            ₹{order.totalAmount.toLocaleString("en-IN")}
                          </td>

                          <td className="py-4">
                            <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                              {order.status}
                            </span>
                          </td>

                          <td className="py-4 text-slate-500">
                            {new Date(order.createdAt).toLocaleDateString("en-IN")}
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>

              </div>

              {/* Low Stock Alerts */}
              <div className="bg-white p-6 rounded-xl shadow-sm">

                <h3 className="text-lg font-bold text-slate-800 mb-4">
                  Low Stock Alerts
                </h3>

                {loading ? (
                  <p className="text-slate-500">
                    Loading inventory...
                  </p>
                ) : lowStockProducts.length === 0 ? (
                  <p className="text-green-600">
                    All products have sufficient stock.
                  </p>
                ) : (
                  <div className="space-y-4">
                    {lowStockProducts.map((product) => (
                      <div
                        key={product._id}
                        className="flex justify-between items-center border-b pb-3"
                      >
                        <div>
                          <p className="font-medium text-slate-800">
                            {product.name}
                          </p>
                          <p className="text-sm text-slate-500">
                            SKU: {product.sku}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="font-bold text-red-600">
                            {product.quantity} left
                          </p>
                          <p className="text-xs text-slate-500">
                            Threshold: {product.lowStockThreshold}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

              </div>

            </div>
          </>
        )}

        {/* Products Page */}
        {activePage === "Products" && <Products />}
       {activePage === "Orders" && <Orders />}
       {activePage === "Analytics" && <Analytics />}
        {/* Coming Soon Pages */}
       

      </main>
    </div>
  );
}

export default App;
