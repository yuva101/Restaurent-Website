import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
export default function OrderSuccess() {
  const navigate = useNavigate();
useEffect(() => {
  localStorage.removeItem("ORDER_IN_PROGRESS");
}, []);
  // ✅ Added: Fetch latest order
  const latestOrder =
    JSON.parse(localStorage.getItem("ORDERS"))?.[0] || null;

  return (
    <section className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="bg-white p-10 rounded-2xl shadow-xl text-center max-w-md w-full">

        <h2 className="text-3xl font-bold text-green-600 mb-4">
          🎉 Order Placed Successfully!
        </h2>

        <p className="mb-4 text-gray-600">
          Your delicious food is on the way🍽️🛵...
        </p>

        {/* ✅ Added: Order Details */}
        {latestOrder && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left text-sm">
            <p><strong>Order ID:</strong> {latestOrder.id}</p>
            <p><strong>Total Paid:</strong> ރ{latestOrder.totalPrice || latestOrder.total}</p>
            <p><strong>Status:</strong> {latestOrder.status}</p>
            <p><strong>Date:</strong> {latestOrder.date}</p>
          </div>
        )}

        <button
          onClick={() => navigate("/")}
          className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg w-full"
        >
          Back to Home
        </button>

      </div>
    </section>
  );
}