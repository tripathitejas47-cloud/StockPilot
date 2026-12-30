
import { useEffect, useState } from "react";
import axios from "axios";
import { Plus, X, ShoppingCart } from "lucide-react";

const ORDER_API = "http://localhost:5000/api/orders";
const PRODUCT_API = "http://localhost:5000/api/products";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [showForm, setShowForm] = useState(false);

  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [quantity, setQuantity] = useState(1);

  const fetchData = async () => {
    try {
      setLoading(true);

      const [ordersResponse, productsResponse] = await Promise.all([
        axios.get(ORDER_API),
        axios.get(PRODUCT_API),
      ]);

      setOrders(ordersResponse.data.orders || []);
      setProducts(productsResponse.data.products || []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load orders.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreateOrder = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      await axios.post(ORDER_API, {
        customerName,
        customerEmail,
        products: [
          {
            productId: selectedProduct,
            quantity: Number(quantity),
          },
        ],
      });

      setSuccess("Order created successfully!");
      setCustomerName("");
      setCustomerEmail("");
      setSelectedProduct("");
      setQuantity(1);
      setShowForm(false);

      await fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create order.");
    }
  };

  const handleStatusChange = async (orderId, status) => {
    setError("");
    setSuccess("");

    try {
      await axios.put(`${ORDER_API}/${orderId}/status`, { status });
      setSuccess("Order status updated successfully!");
      await fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update order status.");
    }
  };

  const closeForm = () => {
    setShowForm(false);
    setCustomerName("");
    setCustomerEmail("");
    setSelectedProduct("");
    setQuantity(1);
  };

  const availableProducts = products.filter(
    (product) => product.quantity > 0
  );

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">
            Orders Management
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Create and manage customer orders.
          </p>
        </div>

        <button
          onClick={() => {
            setError("");
            setSuccess("");
            setShowForm(true);
          }}
          className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-2.5 rounded-lg hover:bg-blue-700"
        >
          <Plus size={18} />
          Create Order
        </button>
      </div>

      {/* Messages */}
      {error && (
        <div className="bg-red-50 text-red-600 p-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="bg-green-50 text-green-700 p-3 rounded-lg text-sm">
          {success}
        </div>
      )}

      {/* Create Order Form */}
      {showForm && (
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm">

          <div className="flex justify-between items-center mb-5">
            <h3 className="font-semibold text-lg">Create New Order</h3>

            <button onClick={closeForm} className="text-slate-500">
              <X size={20} />
            </button>
          </div>

          <form onSubmit={handleCreateOrder} className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-medium mb-1">
                Customer Name
              </label>

              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
                className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter customer name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Customer Email
              </label>

              <input
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                required
                className="w-full border border-slate-300 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="customer@example.com"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Select Product
              </label>

              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                required
                className="w-full border border-slate-300 rounded-lg px-3 py-2 bg-white"
              >
                <option value="">Choose a product</option>

                {availableProducts.map((product) => (
                  <option key={product._id} value={product._id}>
                    {product.name} - ₹{product.price} (Stock: {product.quantity})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Quantity
              </label>

              <input
                type="number"
                min="1"
                max={
                  products.find((p) => p._id === selectedProduct)?.quantity || undefined
                }
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                required
                className="w-full border border-slate-300 rounded-lg px-3 py-2"
              />
            </div>

            <div className="md:col-span-2 flex gap-3">
              <button
                type="submit"
                disabled={!selectedProduct || availableProducts.length === 0}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                Place Order
              </button>

              <button
                type="button"
                onClick={closeForm}
                className="border border-slate-300 px-5 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>

            {availableProducts.length === 0 && (
              <p className="md:col-span-2 text-sm text-red-600">
                No products are currently available in stock.
              </p>
            )}

          </form>
        </div>
      )}

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">

        {loading ? (
          <p className="p-6 text-slate-500">Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="p-10 text-center">
            <ShoppingCart size={35} className="mx-auto text-slate-400 mb-3" />
            <p className="text-slate-500">No orders found.</p>
          </div>
        ) : (

          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">

              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Products</th>
                  <th className="p-4">Amount</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order._id} className="border-t border-slate-100">

                    <td className="p-4">
                      <p className="font-medium text-slate-800">
                        {order.customerName}
                      </p>
                      <p className="text-xs text-slate-500">
                        {order.customerEmail}
                      </p>
                    </td>

                    <td className="p-4">
                      {order.products.map((item, index) => (
                        <p key={index} className="text-slate-600">
                          {item.product?.name || "Product"} × {item.quantity}
                        </p>
                      ))}
                    </td>

                    <td className="p-4 font-medium">
                      ₹{order.totalAmount.toLocaleString("en-IN")}
                    </td>

                    <td className="p-4">
                      <select
                        value={order.status}
                        onChange={(e) =>
                          handleStatusChange(order._id, e.target.value)
                        }
                        className="border border-slate-300 rounded-lg px-2 py-1 bg-white"
                      >
                        {[
                          "Pending",
                          "Processing",
                          "Shipped",
                          "Delivered",
                          "Cancelled",
                        ].map((status) => (
                          <option key={status} value={status}>
                            {status}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="p-4 text-slate-500">
                      {new Date(order.createdAt).toLocaleDateString("en-IN")}
                    </td>

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>

    </div>
  );
}

export default Orders;
