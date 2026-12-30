
import { useEffect, useState } from "react";
import axios from "axios";
import {
  TrendingUp,
  ShoppingCart,
  Package,
  IndianRupee,
} from "lucide-react";

const API_URL = "http://localhost:5000";

function Analytics() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalRevenue: 0,
    lowStockCount: 0,
  });

  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const [dashboardResponse, ordersResponse, productsResponse] =
          await Promise.all([
            axios.get(`${API_URL}/api/dashboard/stats`),
            axios.get(`${API_URL}/api/orders`),
            axios.get(`${API_URL}/api/products`),
          ]);

        setStats(dashboardResponse.data.stats);
        setOrders(ordersResponse.data.orders || []);
        setProducts(productsResponse.data.products || []);
      } catch (err) {
        console.error("Analytics error:", err);
        setError("Unable to load analytics data.");
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, []);

  const statusCounts = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancelled",
  ].map((status) => ({
    status,
    count: orders.filter((order) => order.status === status).length,
  }));

  const topProducts = products
    .map((product) => {
      const sold = orders.reduce((total, order) => {
        if (order.status === "Cancelled") return total;

        const matchingItems = order.products.filter(
          (item) => item.product?._id === product._id
        );

        return (
          total +
          matchingItems.reduce((sum, item) => sum + item.quantity, 0)
        );
      }, 0);

      return { ...product, sold };
    })
    .filter((product) => product.sold > 0)
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 5);

  const maxSold = Math.max(
    ...topProducts.map((product) => product.sold),
    1
  );

  const maxStatusCount = Math.max(
    ...statusCounts.map((item) => item.count),
    1
  );

  const totalStock = products.reduce(
    (total, product) => total + product.quantity,
    0
  );

  const inventoryValue = products.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );

  if (loading) {
    return (
      <div className="bg-white p-6 rounded-xl shadow-sm">
        Loading analytics...
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 text-red-600 p-4 rounded-xl">
        {error}
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div>
        <h2 className="text-2xl font-bold text-slate-800">
          Business Analytics
        </h2>
        <p className="text-slate-500 mt-1">
          Understand your sales and inventory performance.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <IndianRupee className="text-green-600 mb-4" size={28} />
          <p className="text-slate-500">Total Revenue</p>
          <h3 className="text-2xl font-bold mt-2">
            ₹{stats.totalRevenue.toLocaleString("en-IN")}
          </h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <ShoppingCart className="text-blue-600 mb-4" size={28} />
          <p className="text-slate-500">Total Orders</p>
          <h3 className="text-2xl font-bold mt-2">
            {stats.totalOrders}
          </h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <Package className="text-purple-600 mb-4" size={28} />
          <p className="text-slate-500">Available Stock</p>
          <h3 className="text-2xl font-bold mt-2">
            {totalStock} units
          </h3>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm">
          <TrendingUp className="text-orange-600 mb-4" size={28} />
          <p className="text-slate-500">Inventory Value</p>
          <h3 className="text-2xl font-bold mt-2">
            ₹{inventoryValue.toLocaleString("en-IN")}
          </h3>
        </div>

      </div>

      {/* Order Status */}
      <div className="bg-white p-6 rounded-xl shadow-sm">

        <h3 className="text-lg font-bold text-slate-800 mb-6">
          Order Status Overview
        </h3>

        <div className="space-y-5">
          {statusCounts.map((item) => (
            <div key={item.status}>

              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium text-slate-700">
                  {item.status}
                </span>
                <span className="text-slate-500">
                  {item.count} orders
                </span>
              </div>

              <div className="w-full bg-slate-100 rounded-full h-3">
                <div
                  className="bg-blue-600 h-3 rounded-full"
                  style={{
                    width: `${(item.count / maxStatusCount) * 100}%`,
                  }}
                />
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Top Selling Products */}
      <div className="bg-white p-6 rounded-xl shadow-sm">

        <h3 className="text-lg font-bold text-slate-800 mb-5">
          Top Selling Products
        </h3>

        {topProducts.length === 0 ? (
          <p className="text-slate-500">
            No product sales available yet.
          </p>
        ) : (
          <div className="space-y-5">
            {topProducts.map((product) => (
              <div key={product._id}>

                <div className="flex justify-between items-center mb-2">
                  <div>
                    <p className="font-medium text-slate-800">
                      {product.name}
                    </p>
                    <p className="text-xs text-slate-500">
                      SKU: {product.sku}
                    </p>
                  </div>

                  <span className="font-semibold text-slate-700">
                    {product.sold} sold
                  </span>
                </div>

                <div className="w-full bg-slate-100 rounded-full h-3">
                  <div
                    className="bg-green-500 h-3 rounded-full"
                    style={{
                      width: `${(product.sold / maxSold) * 100}%`,
                    }}
                  />
                </div>

              </div>
            ))}
          </div>
        )}

      </div>

      {/* Inventory Table */}
      <div className="bg-white p-6 rounded-xl shadow-sm overflow-x-auto">

        <h3 className="text-lg font-bold text-slate-800 mb-5">
          Inventory Overview
        </h3>

        <table className="w-full text-sm text-left">

          <thead className="bg-slate-50 text-slate-600">
            <tr>
              <th className="p-3">Product</th>
              <th className="p-3">SKU</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Stock Value</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product._id} className="border-t">

                <td className="p-3 font-medium">
                  {product.name}
                </td>

                <td className="p-3">{product.sku}</td>

                <td className="p-3">{product.quantity}</td>

                <td className="p-3">
                  ₹{(product.price * product.quantity).toLocaleString("en-IN")}
                </td>

                <td className="p-3">
                  {product.quantity <= product.lowStockThreshold ? (
                    <span className="bg-red-100 text-red-700 px-2 py-1 rounded-full text-xs">
                      Low Stock
                    </span>
                  ) : (
                    <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                      In Stock
                    </span>
                  )}
                </td>

              </tr>
            ))}
          </tbody>

        </table>

      </div>

    </div>
  );
}

export default Analytics;
